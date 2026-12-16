#!/usr/bin/env bash
# Test complet du dépôt : imports, qualité, tests unitaires et d'intégration, parcours d'authentification
# sur une vraie API démarrée, puis build du frontend.
#
#   ./scripts/test_all.sh                 depuis la racine du dépôt
#   SKIP_BUILD=1 ./scripts/test_all.sh    saute le build du frontend (plus rapide)
#
# Prérequis : MongoDB et Redis joignables (docker compose -f docker-compose.dev.yml up -d)
# et les dépendances installées (pip install -r backend/requirements-dev.txt ; npm ci dans frontend/).
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export ROOT
PY="$(command -v python3 || command -v python)"
export PY

RESULTS=()
FAILED=0
SMOKE_PORT=8765
SMOKE_DB=sira_mathlab_smoke
SMOKE_REDIS_DB=14
UVICORN_PID=""

record() { RESULTS+=("$1  $2"); [ "$1" = "ÉCHEC" ] && FAILED=1; return 0; }

run() {
  local name="$1"; shift
  echo; echo "=== $name ==="
  if "$@"; then record "OK    " "$name"; else record "ÉCHEC" "$name"; fi
}

skip() { echo; echo "=== $1 ==="; echo "  ignoré : $2"; record "IGNORÉ" "$1 ($2)"; }

port_open() { "$PY" - "$1" "$2" <<'PYEOF'
import socket, sys
try:
    socket.create_connection((sys.argv[1], int(sys.argv[2])), timeout=2).close()
except OSError:
    sys.exit(1)
PYEOF
}

cleanup() {
  [ -n "$UVICORN_PID" ] && kill "$UVICORN_PID" 2>/dev/null
  "$PY" - <<PYEOF 2>/dev/null
import os
try:
    from pymongo import MongoClient
    MongoClient(os.environ.get("MONGO_URI", "mongodb://localhost:27017"), serverSelectionTimeoutMS=1500).drop_database("$SMOKE_DB")
    import redis
    redis.Redis(host=os.environ.get("REDIS_HOST", "localhost"), db=$SMOKE_REDIS_DB).flushdb()
except Exception:
    pass
PYEOF
}
trap cleanup EXIT

# ---------------------------------------------------------------- backend
echo "##### BACKEND #####"
run "backend : imports internes" bash -c 'cd "$ROOT/backend" && "$PY" -m scripts.check_imports'

if command -v ruff >/dev/null 2>&1; then
  run "backend : ruff (qualité du code)" bash -c 'cd "$ROOT/backend" && ruff check .'
else
  skip "backend : ruff" "ruff non installé (pip install -r requirements-dev.txt)"
fi

SERVICES_UP=1
port_open localhost 27017 || SERVICES_UP=0
port_open localhost 6379 || SERVICES_UP=0

if [ "$SERVICES_UP" = "1" ] && "$PY" -c "import fastapi, pymongo, redis, jose, passlib, pytest" 2>/dev/null; then
  run "backend : pytest (unitaires + intégration)" bash -c 'cd "$ROOT/backend" && "$PY" -m pytest -q'

  echo; echo "=== backend : API réelle (démarrage sur le port $SMOKE_PORT) ==="
  (
    cd "$ROOT/backend" || exit 1
    ENVIRONMENT=development \
    MONGO_URI="${MONGO_URI:-mongodb://localhost:27017}" \
    DATABASE_NAME="$SMOKE_DB" \
    JWT_SECRET_KEY="$("$PY" -c 'import secrets; print(secrets.token_urlsafe(48))')" \
    REDIS_DB="$SMOKE_REDIS_DB" \
    exec "$PY" -m uvicorn app.main:app --port "$SMOKE_PORT" --log-level warning
  ) &
  UVICORN_PID=$!

  READY=0
  for _ in $(seq 1 40); do
    if curl -fsS "http://localhost:$SMOKE_PORT/api/health" >/dev/null 2>&1; then READY=1; break; fi
    sleep 1
  done

  if [ "$READY" = "1" ]; then
    record "OK    " "backend : l'API démarre et /api/health répond"
    run "backend : parcours connexion / refresh / déconnexion" \
      env BASE="http://localhost:$SMOKE_PORT/api" bash "$ROOT/backend/scripts/smoke_auth.sh"
  else
    record "ÉCHEC" "backend : l'API ne démarre pas (lance-la à la main pour voir l'erreur)"
  fi
  kill "$UVICORN_PID" 2>/dev/null; UVICORN_PID=""
else
  [ "$SERVICES_UP" = "0" ] && reason="MongoDB/Redis injoignables : docker compose -f docker-compose.dev.yml up -d" \
                           || reason="dépendances Python manquantes : pip install -r backend/requirements-dev.txt"
  skip "backend : pytest et API réelle" "$reason"
fi

# --------------------------------------------------------------- frontend
echo; echo "##### FRONTEND #####"
if [ ! -d "$ROOT/frontend/node_modules" ]; then
  skip "frontend : imports, types, lint, tests, build" "node_modules absent : cd frontend && npm ci"
else
  run "frontend : imports" bash -c 'cd "$ROOT/frontend" && node scripts/check-imports.mjs'
  run "frontend : types (tsc)" bash -c 'cd "$ROOT/frontend" && npm run -s typecheck'
  run "frontend : lint (eslint)" bash -c 'cd "$ROOT/frontend" && npm run -s lint'
  run "frontend : tests unitaires (vitest)" bash -c 'cd "$ROOT/frontend" && npm test --silent'
  if [ "${SKIP_BUILD:-0}" = "1" ]; then
    skip "frontend : build" "SKIP_BUILD=1"
  else
    run "frontend : build de production" bash -c 'cd "$ROOT/frontend" && npm run -s build'
  fi
fi

# ---------------------------------------------------------------- bilan
echo; echo "=============== BILAN ==============="
for line in "${RESULTS[@]}"; do echo "  $line"; done
echo
SKIPPED=0
for line in "${RESULTS[@]}"; do case "$line" in IGNORÉ*) SKIPPED=$((SKIPPED + 1));; esac; done
if [ "$FAILED" != "0" ]; then
  echo "Des étapes ont échoué : relis les sections ci-dessus."
elif [ "$SKIPPED" != "0" ]; then
  echo "Aucun échec, MAIS $SKIPPED étape(s) ignorée(s) : le test n'est pas complet tant qu'elles n'ont pas tourné."
else
  echo "Tout est vert."
fi
exit "$FAILED"
