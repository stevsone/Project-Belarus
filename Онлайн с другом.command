#!/bin/bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"

PORT="${PORT:-5188}"
NODE_BIN="$(command -v node || true)"

if [ -z "$NODE_BIN" ]; then
  echo "Не найден node. Установите Node.js и повторите."
  exit 1
fi

echo "Запускаю Project Belarus (сервер + публичная ссылка для друга)..."
"$NODE_BIN" scripts/server.mjs &
SRV_PID=$!

LOG="$(mktemp -t belarus_tunnel.XXXXXX)"
TUN_PID=""
cleanup() {
  [ -n "$TUN_PID" ] && kill "$TUN_PID" 2>/dev/null || true
  kill "$SRV_PID" 2>/dev/null || true
  rm -f "$LOG"
}
trap cleanup EXIT INT TERM

sleep 1.2

# Try Pinggy SSH over port 443 first (works even when port 7844/22 are blocked by router/VPN)
ssh -T -p 443 -o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30 -o BatchMode=yes -R0:127.0.0.1:"${PORT}" a.pinggy.io > "$LOG" 2>&1 &
TUN_PID=$!

URL=""
for _ in $(seq 1 24); do
  URL="$(grep -Eo 'https://[a-z0-9-]+\.(run\.pinggy-free\.link|free\.pinggy\.net)' "$LOG" | head -n 1 || true)"
  if [ -n "$URL" ]; then break; fi
  sleep 0.5
done

# Fallback to Cloudflare Quick Tunnel if installed and Pinggy didn't respond
if [ -z "$URL" ] && command -v cloudflared >/dev/null 2>&1; then
  kill "$TUN_PID" 2>/dev/null || true
  cloudflared tunnel --url "http://127.0.0.1:${PORT}" --no-autoupdate > "$LOG" 2>&1 &
  TUN_PID=$!
  for _ in $(seq 1 30); do
    URL="$(grep -Eo 'https://[a-z0-9-]+\.trycloudflare\.com' "$LOG" | head -n 1 || true)"
    if [ -n "$URL" ]; then break; fi
    sleep 0.5
  done
fi

if [ -n "$URL" ]; then
  INVITE="${URL}/?room=minsk-1"
  printf '%s' "$INVITE" | pbcopy 2>/dev/null || true
  echo ""
  echo "============================================================"
  echo "  ССЫЛКА ДЛЯ ДРУГА (уже скопирована в буфер обмена!):"
  echo "  $INVITE"
  echo "============================================================"
  echo "Не закрывайте это окно, пока играете вместе."
  echo ""
  open "http://127.0.0.1:${PORT}/?room=minsk-1" 2>/dev/null || true
else
  echo "Не удалось поднять внешний туннель. Проверьте интернет."
  cat "$LOG" | tail -n 20
fi

wait "$TUN_PID"
