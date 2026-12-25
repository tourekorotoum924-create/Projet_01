#!/usr/bin/env bash
# Démarre l'environnement de développement de Sira Mathlab :
# MongoDB + Redis (Docker, si la base est locale), API FastAPI (port 8000) et frontend Vite (port 5173).
#
#   ./scripts/start_dev.sh          # tout démarrer
#   Ctrl+C                          # tout arrêter proprement (les ports sont libérés)

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND="$ROOT/backend"
FRONTEND="$ROOT/frontend"

info() { printf '\033[1;34m▶ %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m⚠ %s\033[0m\n' "$*"; }

# 1. Libérer les ports d'un ancien lancement (erreur « Address already in use »)
for PORT in 8000 5173; do
  PIDS="$(lsof -t -i :"$PORT" 2>/dev/null || true)"
  if [ -n "$PIDS" ]; then
    warn "Port $PORT occupé : arrêt du processus $PIDS"
    kill -9 $PIDS 2>/dev/null || true
  fi
done

# 2. Fichier .env du backend : créé depuis l'exemple SEULEMENT s'il n'existe pas
if [ ! -f "$BACKEND/.env" ]; then
  cp "$BACKEND/.env.example" "$BACKEND/.env"
  warn "backend/.env créé depuis .env.example : pense à renseigner JWT_SECRET_KEY"
  warn "  python -c \"import secrets; print(secrets.token_urlsafe(48))\""
fi

# 3. MongoDB en local seulement si MONGO_URI pointe vers localhost (sinon Atlas est utilisé)
MONGO_URI="$(grep -E '^MONGO_URI=' "$BACKEND/.env" | cut -d= -f2- || true)"
if [[ "$MONGO_URI" == *localhost* || "$MONGO_URI" == *127.0.0.1* ]]; then
  if command -v docker >/dev/null 2>&1; then
    info "MongoDB (docker-compose.dev.yml)"
    docker compose -f "$ROOT/docker-compose.dev.yml" up -d mongo
  else
    warn "Docker introuvable : MongoDB doit déjà tourner sur localhost"
  fi
else
  info "MONGO_URI distant (Atlas) : pas de MongoDB local"
fi

# 3 bis. Redis (sessions, limitation de débit) : toujours en local en développement
REDIS_HOST="$(grep -E '^REDIS_HOST=' "$BACKEND/.env" | cut -d= -f2- || true)"
REDIS_HOST="${REDIS_HOST:-localhost}"
if [[ "$REDIS_HOST" == "localhost" || "$REDIS_HOST" == "127.0.0.1" ]]; then
  if (exec 3<>/dev/tcp/127.0.0.1/6379) 2>/dev/null; then
    info "Redis déjà démarré"
  elif command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then
    info "Redis (docker-compose.dev.yml)"
    docker compose -f "$ROOT/docker-compose.dev.yml" up -d redis
  elif command -v redis-server >/dev/null 2>&1; then
    info "Redis (redis-server local)"
    redis-server --daemonize yes >/dev/null
  else
    warn "Redis introuvable : installe-le avec  sudo apt-get update && sudo apt-get install -y redis-server"
  fi
fi

# 4. Dépendances (installées seulement si nécessaire)
info "Dépendances Python"
pip install -q -r "$BACKEND/requirements-dev.txt"
if [ ! -d "$FRONTEND/node_modules" ]; then
  info "Dépendances npm (premier lancement)"
  (cd "$FRONTEND" && npm ci)
fi

# 5. Lancer l'API et le frontend
info "API FastAPI"
(cd "$BACKEND" && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000) &
API_PID=$!

info "Frontend Vite"
(cd "$FRONTEND" && npm run dev -- --host 0.0.0.0 --port 5173) &
WEB_PID=$!

# 6. Ctrl+C arrête les deux serveurs
cleanup() {
  echo
  info "Arrêt des serveurs"
  kill "$API_PID" "$WEB_PID" 2>/dev/null || true
  pkill -P "$API_PID" 2>/dev/null || true
  pkill -P "$WEB_PID" 2>/dev/null || true
}
trap cleanup INT TERM EXIT

echo
info "API      : http://localhost:8000/api/docs"
info "Frontend : http://localhost:5173"
info "Ctrl+C pour tout arrêter"
wait
