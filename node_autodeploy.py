"""Read-only Git deployer for the Node.js Gameverse bot on Pterodactyl.

Runtime state is deliberately outside the Git worktree so deploys never replace
WhatsApp credentials or the bot's database.  This replaces the old Pokeplex
worker supervisor; it does not delete its data.
"""
from __future__ import annotations

import os
from pathlib import Path
import hashlib
import shutil
import subprocess
import sys
import time


HOME = Path("/home/container")
STATE = HOME / ".gameverse-node-production"
REPO = "ssh://git@ssh.github.com:443/ERIKFABIANO/gameversebotnovo.git"
BRANCH = "main"
PIN = "[ssh.github.com]:443 ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl\n"
child: subprocess.Popen[str] | None = None


def run(args, *, cwd: Path | None = None, env: dict[str, str] | None = None, capture=False, timeout=900):
    result = subprocess.run(
        [str(arg) for arg in args], cwd=cwd, env=env, text=True,
        check=True, timeout=timeout,
        stdout=subprocess.PIPE if capture else None,
    )
    return result.stdout.strip() if capture else ""


def git_environment() -> dict[str, str]:
    # Reuse the deploy key already installed for this Pterodactyl server.  The
    # key is never copied into a release or printed in logs.
    legacy_state = HOME / ".gameverse-production"
    key = legacy_state / "deploy-key-fixed"
    if not key.exists():
        raise RuntimeError("Dedicated deploy key is missing")
    key.chmod(0o600)
    known_hosts = STATE / "known_hosts"
    known_hosts.write_text(PIN)
    ssh = shutil.which("ssh") or str(legacy_state / "tools/usr/bin/ssh")
    if not Path(ssh).exists() and not shutil.which("ssh"):
        raise RuntimeError("SSH client is missing")
    return dict(
        os.environ,
        GIT_TERMINAL_PROMPT="0",
        GIT_SSH_VARIANT="ssh",
        GIT_SSH_COMMAND=(
            f"{ssh} -i {key} -o IdentitiesOnly=yes -o BatchMode=yes "
            f"-o StrictHostKeyChecking=yes -o UserKnownHostsFile={known_hosts} "
            "-o HostKeyAlgorithms=ssh-ed25519 -o ConnectTimeout=20"
        ),
    )


def fetch(env: dict[str, str]) -> str:
    mirror = STATE / "repository.git"
    if not mirror.exists():
        run(["git", "init", "--bare", mirror], env=env)
        run(["git", "--git-dir", mirror, "remote", "add", "origin", REPO], env=env)
    # Existing mirrors may have been created for another bot.  Resetting only
    # their remote URL is safe; it changes neither production state nor GitHub.
    run(["git", "--git-dir", mirror, "remote", "set-url", "origin", REPO], env=env)
    run(["git", "--git-dir", mirror, "fetch", "--depth=1", "origin", BRANCH], env=env, timeout=120)
    return run(["git", "--git-dir", mirror, "rev-parse", "FETCH_HEAD"], env=env, capture=True)


def prepare(sha: str, env: dict[str, str]) -> Path:
    release = STATE / "releases" / sha
    marker = release / ".prepared"
    if marker.exists():
        return release
    if not release.exists():
        run(["git", "--git-dir", STATE / "repository.git", "worktree", "add", "--detach", release, sha], env=env)
    package_dir = release / "start"
    if not (package_dir / "package.json").exists():
        raise RuntimeError("Invalid Gameverse release: start/package.json is missing")
    lock = package_dir / "package-lock.json"
    source = lock if lock.exists() else package_dir / "package.json"
    digest = hashlib.sha256(source.read_bytes()).hexdigest()[:20]
    cache = STATE / "dependencies" / digest
    cache_marker = cache / ".prepared"
    modules = cache / "node_modules"
    print("DEPLOY PREPARE:", sha, "; dependencies:", digest, flush=True)
    if not cache_marker.exists() or not modules.exists():
        if cache.exists():
            shutil.rmtree(cache)
        cache.mkdir(parents=True)
        shutil.copy2(package_dir / "package.json", cache / "package.json")
        if lock.exists():
            shutil.copy2(lock, cache / "package-lock.json")
        run(["npm", "ci", "--omit=dev", "--no-audit", "--no-fund"], cwd=cache, env=env, timeout=1200)
        cache_marker.write_text(digest)
    target = package_dir / "node_modules"
    if target.exists() or target.is_symlink():
        if target.is_symlink():
            target.unlink()
        else:
            shutil.rmtree(target)
    target.symlink_to(modules, target_is_directory=True)
    marker.write_text(sha)
    return release


def migrate_session_once() -> None:
    """Import only authentication JSON from the retired Pokeplex gateway.

    The Gameverse game database intentionally starts empty.  Authentication
    files are copied only if Gameverse has no session yet, avoiding accidental
    credential replacement on future deploys.
    """
    target = STATE / "database" / "qr-code"
    target.mkdir(parents=True, exist_ok=True)
    if any(target.iterdir()):
        return
    source = HOME / ".gameverse-production" / "whatsapp"
    if not source.is_dir():
        print("SESSION: no prior gateway session found; pair via QR/code once", flush=True)
        return
    copied = 0
    for item in source.glob("*.json"):
        shutil.copy2(item, target / item.name)
        copied += 1
    print(f"SESSION: imported {copied} authentication file(s); game database remains empty", flush=True)


def runtime_environment(release: Path) -> dict[str, str]:
    env = dict(os.environ)
    env["DATABASE_PATH"] = str(STATE / "database")
    env["GAMEVERSE_DEPLOY_SHA"] = release.name
    # Optional runtime settings belong only in this protected file, never Git.
    config = STATE / ".env"
    if config.exists():
        for line in config.read_text(encoding="utf-8-sig").splitlines():
            if "=" in line and not line.lstrip().startswith("#"):
                key, value = line.split("=", 1)
                env.setdefault(key.strip(), value.strip())
    return env


def stop(*_):
    global child
    if child and child.poll() is None:
        child.terminate()
        try:
            child.wait(timeout=30)
        except subprocess.TimeoutExpired:
            child.kill()
    raise SystemExit(0)


def main():
    global child
    os.umask(0o077)
    for directory in (STATE, STATE / "releases", STATE / "database", STATE / "logs", STATE / "dependencies"):
        directory.mkdir(parents=True, exist_ok=True)
        directory.chmod(0o700)
    env = git_environment()
    sha = fetch(env)
    release = prepare(sha, env)
    migrate_session_once()
    package_dir = release / "start"
    print("DEPLOY ACTIVE:", sha, "; Gameverse application process; persistent state preserved", flush=True)
    child = subprocess.Popen(["node", "bootstrap.js"], cwd=package_dir, env=runtime_environment(release))
    return child.wait()


if __name__ == "__main__":
    try:
        sys.exit(main())
    finally:
        if child and child.poll() is None:
            child.terminate()
