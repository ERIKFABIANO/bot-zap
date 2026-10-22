"""Minimal Gameverse Node deploy entrypoint for Pterodactyl."""
import os
from pathlib import Path
import shutil
import subprocess

HOME = Path('/home/container')
STATE = HOME / '.gameverse-node-production'
REPO = 'ssh://git@ssh.github.com:443/ERIKFABIANO/gameversebotnovo.git'
PIN = '[ssh.github.com]:443 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl\n'


def run(args, **kwargs):
    return subprocess.run([str(arg) for arg in args], check=True, **kwargs)


def main():
    os.umask(0o077)
    for folder in (STATE, STATE / 'releases', STATE / 'database'):
        folder.mkdir(parents=True, exist_ok=True)
        folder.chmod(0o700)

    # The Pterodactyl container UID has no passwd entry.  Supply its name only
    # for child processes, so OpenSSH can run without modifying the host.
    import ptero_services
    ptero_services.postgres_identity()
    env = ptero_services.PG_ENV or dict(os.environ)
    env['GIT_TERMINAL_PROMPT'] = '0'
    key = STATE / 'gameversebotnovo-pterodactyl-deploy'
    if not key.exists():
        raise RuntimeError('Repository deploy key is missing')
    key.chmod(0o600)
    known_hosts = STATE / 'known_hosts'
    known_hosts.write_text(PIN)
    ssh = shutil.which('ssh') or str(HOME / '.gameverse-production' / 'tools/usr/bin/ssh')
    env['GIT_SSH_COMMAND'] = (
        f'{ssh} -i {key} -o IdentitiesOnly=yes -o BatchMode=yes '
        f'-o StrictHostKeyChecking=yes -o UserKnownHostsFile={known_hosts} '
        '-o HostKeyAlgorithms=ssh-ed25519'
    )

    mirror = STATE / 'repository.git'
    if not mirror.exists():
        run(['git', 'init', '--bare', mirror], env=env)
        run(['git', '--git-dir', mirror, 'remote', 'add', 'origin', REPO], env=env)
    run(['git', '--git-dir', mirror, 'remote', 'set-url', 'origin', REPO], env=env)
    run(['git', '--git-dir', mirror, 'fetch', '--depth=1', 'origin', 'main'], env=env)
    sha = subprocess.check_output(['git', '--git-dir', str(mirror), 'rev-parse', 'FETCH_HEAD'], env=env, text=True).strip()
    release = STATE / 'releases' / sha
    if not release.exists():
        run(['git', '--git-dir', mirror, 'worktree', 'add', '--detach', release, sha], env=env)
    app = release / 'start'
    if not (app / 'package.json').exists():
        raise RuntimeError('Invalid release: start/package.json is missing')
    # A failed/partial checkout must never enter the restart loop.  Rehydrate
    # tracked files in-place before running Node (node_modules stays intact).
    required_files = (
        app / 'dados' / 'src' / 'index.js',
        app / 'dados' / 'src' / 'funcs' / 'pokemon' / 'core' / 'pokeapi.js',
        app / 'dadospokeapi' / 'index.js',
    )
    if any(not file.exists() for file in required_files):
        print('Repairing incomplete Git release checkout...', flush=True)
        run(['git', '-C', release, 'reset', '--hard', sha], env=env)
    missing_files = [str(file.relative_to(app)) for file in required_files if not file.exists()]
    if missing_files:
        raise RuntimeError(f'Invalid release: required files are missing: {", ".join(missing_files)}')
    if not (app / 'node_modules').exists():
        run(['npm', 'ci', '--omit=dev', '--no-audit', '--no-fund'], cwd=app, env=env)

    auth = STATE / 'database' / 'qr-code'
    auth.mkdir(parents=True, exist_ok=True)
    source = HOME / '.gameverse-production' / 'whatsapp'
    if not any(auth.iterdir()) and source.is_dir():
        for credential in source.glob('*.json'):
            shutil.copy2(credential, auth / credential.name)

    # Repository releases are immutable.  Keep operator configuration outside
    # Git, copy it into each release at boot, and load the private R2 env file.
    persistent_config = STATE / 'database' / 'config.json'
    if not persistent_config.exists():
        raise RuntimeError('Persistent bot config is missing')
    shutil.copy2(persistent_config, app / 'dados' / 'src' / 'config.json')
    runtime_env = STATE / '.env'
    if not runtime_env.exists():
        raise RuntimeError('Persistent R2 environment file is missing')
    env['DATABASE_PATH'] = str(STATE / 'database')
    print(f'DEPLOY ACTIVE: {sha}; Gameverse Node runtime; persistent state preserved', flush=True)
    os.chdir(app)
    os.execvpe('node', ['node', f'--env-file={runtime_env}', 'bootstrap.js'], env)


if __name__ == '__main__':
    main()
