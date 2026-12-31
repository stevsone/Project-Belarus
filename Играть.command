#!/bin/zsh
set -eu
cd "${0:A:h}"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
url='http://127.0.0.1:5188/'
running() {
  curl --noproxy '*' -fsS --max-time 1 "${url}api/health" 2>/dev/null | grep -q '"ok":true'
}
launch_game() {
  open -a 'Google Chrome' "$url" || open "$url"
}
if running; then
  launch_game
  exit 0
fi
echo 'PROJECT BELARUS · Underground Edition'
echo 'Оставьте окно открытым во время игры. Для остановки нажмите Control+C.'
node scripts/server.mjs &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
trap 'exit' INT TERM HUP
for attempt in {1..50}; do
  if running; then launch_game; wait "$server"; exit; fi
  sleep .1
done
echo 'Не удалось запустить сервер игры на порту 5188.'
exit 1
