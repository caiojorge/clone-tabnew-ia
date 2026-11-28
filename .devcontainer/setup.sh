#!/usr/bin/env bash
# Reinstala o que é perdido quando o contêiner do Codespace é reconstruído.
# Pode ser executado várias vezes: só instala o que estiver faltando.
set -euo pipefail

export PATH="$HOME/.local/bin:$PATH"

# Google Chrome
if ! command -v google-chrome >/dev/null; then
  tmp=$(mktemp -d)
  curl -fsSL -o "$tmp/chrome.deb" https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
  chmod 755 "$tmp"
  sudo apt-get update
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y "$tmp/chrome.deb"
  rm -rf "$tmp"
fi

# Claude Code (necessário para registrar o MCP)
if ! command -v claude >/dev/null; then
  curl -fsSL https://claude.ai/install.sh | bash
fi

# MCP do Chrome DevTools, no escopo do usuário
if ! claude mcp get chrome-devtools >/dev/null 2>&1; then
  claude mcp add --scope user chrome-devtools -- npx -y chrome-devtools-mcp@latest \
    --headless --isolated --executable-path=/usr/bin/google-chrome \
    --no-usage-statistics --no-performance-crux
fi
