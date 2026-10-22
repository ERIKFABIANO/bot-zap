"""Minimal Gameverse Node deploy entrypoint for Pterodactyl."""
import os
from pathlib import Path
import shutil
import subprocess

HOME = Path('/home/container')
STATE = HOME / '.gameverse-node-production'
# The production source repository is public.  HTTPS keeps this boot path
# independent of a Pterodactyl UID, an SSH key, and ssh.github.com routing.
REPO = 'https://github.com/ERIKFABIANO/gameversebotnovo.git'


def run(args, **kwargs):
    return subprocess.run([str(arg) for arg in args], check=True, **kwargs)


def main():
    os.umask(0o077)
    for folder in (STATE, STATE / 'releases', STATE / 'database'):
        folder.mkdir(parents=True, exist_ok=True)
        folder.chmod(0o700)

    env = dict(os.environ)
    env['GIT_TERMINAL_PROMPT'] = '0'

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
    if not (app / 'node_modules').exists():
        run(['npm', 'ci', '--omit=dev', '--no-audit', '--no-fund'], cwd=app, env=env)

    auth = STATE / 'database' / 'qr-code'
    auth.mkdir(parents=True, exist_ok=True)
    source = HOME / '.gameverse-production' / 'whatsapp'
    if not any(auth.iterdir()) and source.is_dir():
        for credential in source.glob('*.json'):
            shutil.copy2(credential, auth / credential.name)
    env['DATABASE_PATH'] = str(STATE / 'database')
    print(f'DEPLOY ACTIVE: {sha}; Gameverse Node runtime; persistent state preserved', flush=True)
    os.chdir(app)
    os.execvpe('node', ['node', 'bootstrap.js'], env)


if __name__ == '__main__':
    main()
