#!/usr/bin/env bash

# ==============================================================================
#  GAMEVERSE BOT - UNIVERSAL GOOGLE DRIVE VPS BOOTSTRAPPER
# ==============================================================================

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

clear
echo -e "${CYAN}${BOLD}"
echo "  ================================================================"
echo "   🚀 GAMEVERSE BOT - GOOGLE DRIVE AUTO-INSTALLER (VPS)"
echo "  ================================================================"
echo -e "${NC}"

NODE_REQUIRED_MAJOR=20

# Detect root / sudo
if [ "$(id -u)" -ne 0 ]; then
    SUDO="sudo"
else
    SUDO=""
fi

# Detect Package Manager
PKG_MANAGER=""
if command -v apt-get >/dev/null 2>&1; then PKG_MANAGER="apt";
elif command -v dnf >/dev/null 2>&1; then PKG_MANAGER="dnf";
elif command -v yum >/dev/null 2>&1; then PKG_MANAGER="yum";
elif command -v apk >/dev/null 2>&1; then PKG_MANAGER="apk";
elif command -v pacman >/dev/null 2>&1; then PKG_MANAGER="pacman";
fi

# Install system utilities if needed
install_deps() {
    echo -e "${BLUE}[INFO]${NC} Verificando utilitários de sistema (curl, unzip, ffmpeg)..."
    case $PKG_MANAGER in
        apt) $SUDO apt-get update -y && $SUDO apt-get install -y curl wget git unzip python3 ffmpeg build-essential ;;
        dnf|yum) $SUDO $PKG_MANAGER install -y curl wget git unzip python3 ffmpeg gcc gcc-c++ make ;;
        apk) $SUDO apk add curl wget git unzip python3 ffmpeg build-base ;;
        pacman) $SUDO pacman -Sy --noconfirm curl wget git unzip python ffmpeg base-devel ;;
    esac
}
install_deps >/dev/null 2>&1 || true

# Check & Install Node.js
if ! command -v node >/dev/null 2>&1 || [ "$(node -v | cut -d'v' -f2 | cut -d'.' -f1)" -lt "$NODE_REQUIRED_MAJOR" ]; then
    echo -e "${BLUE}[INFO]${NC} Instalando Node.js v20 LTS..."
    if [ "$PKG_MANAGER" = "apt" ]; then
        curl -fsSL https://deb.nodesource.com/setup_20.x | $SUDO -E bash -
        $SUDO apt-get install -y nodejs
    elif [ "$PKG_MANAGER" = "dnf" ] || [ "$PKG_MANAGER" = "yum" ]; then
        curl -fsSL https://rpm.nodesource.com/setup_20.x | $SUDO bash -
        $SUDO $PKG_MANAGER install -y nodejs
    else
        NODE_TAR="node-v20.18.0-linux-x64.tar.xz"
        curl -fsSL "https://nodejs.org/dist/v20.18.0/${NODE_TAR}" -o "/tmp/${NODE_TAR}"
        $SUDO tar -xJf "/tmp/${NODE_TAR}" -C /usr/local --strip-components=1
        rm -f "/tmp/${NODE_TAR}"
    fi
fi

# Execute Node.js bootstrap script
if [ -f "bootstrap.js" ]; then
    node bootstrap.js "$@"
else
    echo -e "${YELLOW}[WARNING]${NC} bootstrap.js não encontrado no diretório atual. Baixando de emergência..."
    curl -fsSL -o bootstrap.js https://raw.githubusercontent.com/gameversekim13-svg/gameverse/main/bootstrap.js 2>/dev/null || true
    node bootstrap.js "$@"
fi
