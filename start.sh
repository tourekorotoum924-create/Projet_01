#!/usr/bin/env bash
# Démarrage de Sira MathLab (backend FastAPI + frontend)

ROOT=/workspaces/Projet_01

# 1. Libérer les ports si un ancien serveur tourne encore
for PORT in 8000 5173; do
  PID=$(lsof -t -i :$PORT 2>/dev/null)
  if [ -n "$PID" ]; then
    echo "Port $PORT occupé, arrêt du processus $PID"
    kill -9 $PID
  fi
done

# 2. Backend
cd "$ROOT/backend"
[ -f .env ] || cp .env.example .env    # ne copie l'exemple que si .env n'existe pas
pip install -q -r requirements-dev.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACK_PID=$!

# 3. Frontend
cd "$ROOT/frontend"
[ -d node_modules ] || npm install
npm run dev -- --host 0.0.0.0 &
FRONT_PID=$!

# 4. Ctrl+C arrête les deux proprement
trap "echo; echo 'Arrêt...'; kill $BACK_PID $FRONT_PID 2>/dev/null; exit 0" INT TERM
echo "Backend  : http://localhost:8000/docs"
echo "Frontend : http://localhost:5173"
wait
