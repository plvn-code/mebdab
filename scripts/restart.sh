#!/bin/zsh
# Rebuild and restart the production preview on port 3037.
cd "$(dirname "$0")/.." && npm run build >/tmp/mebdab-build.log 2>&1 || { tail -30 /tmp/mebdab-build.log; exit 1; }
kill $(lsof -ti tcp:3037 -sTCP:LISTEN) 2>/dev/null; sleep 1
nohup npx next start -p 3037 >/tmp/mebdab-3037.log 2>&1 &
sleep 2; curl -s -o /dev/null -w "3037: %{http_code}\n" http://localhost:3037/
