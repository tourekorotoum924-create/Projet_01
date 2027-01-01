#!/usr/bin/env bash
# Démarre Sira MathLab dans Codespaces : MongoDB, Redis et l'API (Docker), puis le site (Vite, port 5173).
# Usage, depuis /workspaces/Projet_01 :
#   bash demarrer.sh            démarre tout
#   bash demarrer.sh --build    reconstruit d'abord l'image de l'API (après une mise à jour des sujets)
# Ne supprime jamais les volumes : les données MongoDB sont conservées.
set -u
cd "$(dirname "$0")"

OVERRIDE=/tmp/sira-compose-codespaces.yml
cat > "$OVERRIDE" <<'EOF'
# Créé par demarrer.sh : ouvre l'API sur localhost:8000 pour le site de développement (Vite)
services:
  api:
    ports:
      - "127.0.0.1:8000:8000"
EOF
DC=(docker compose -f docker-compose.yml -f "$OVERRIDE")

etape() { printf '\n\033[1;34m▶ %s\033[0m\n' "$*"; }
ok()    { printf '\033[1;32m✔ %s\033[0m\n' "$*"; }
ko()    { printf '\033[1;31m✘ %s\033[0m\n' "$*"; }

etape "1/5 Vérification de Docker"
if ! docker info >/dev/null 2>&1; then
  ko "Docker ne répond pas. Attendez une minute que le Codespace finisse de démarrer, puis relancez."
  exit 1
fi
ok "Docker répond"

if [ "${1:-}" = "--build" ]; then
  etape "Reconstruction de l'image de l'API"
  if ! "${DC[@]}" build api; then
    echo "Cache de construction abîmé : nettoyage (les volumes ne sont pas touchés), puis nouvel essai"
    docker builder prune -a -f >/dev/null
    "${DC[@]}" build api || { ko "La construction a échoué : envoyez la sortie ci-dessus."; exit 1; }
  fi
fi

etape "2/5 Démarrage de MongoDB et Redis"
if ! "${DC[@]}" up -d mongo redis 2>/tmp/demarrer.err; then
  cat /tmp/demarrer.err
  echo "Conteneurs abîmés : recréation (les données sont dans les volumes et sont conservées)"
  "${DC[@]}" up -d --force-recreate mongo redis || { ko "MongoDB/Redis ne démarrent pas."; exit 1; }
fi

etape "3/5 Démarrage de l'API (port 8000)"
if ! "${DC[@]}" up -d api 2>/tmp/demarrer.err; then
  cat /tmp/demarrer.err
  echo "Recréation du conteneur de l'API"
  "${DC[@]}" up -d --force-recreate api || { ko "L'API ne démarre pas."; exit 1; }
fi

etape "4/5 Attente que l'API réponde"
for i in $(seq 1 60); do
  if curl -fs http://localhost:8000/api/site/settings >/dev/null 2>&1; then
    ok "API prête sur http://localhost:8000"
    break
  fi
  if [ "$i" -eq 60 ]; then
    ko "L'API ne répond pas après 2 minutes. Dernières lignes du journal :"
    "${DC[@]}" logs --tail=30 api
    exit 1
  fi
  sleep 2
done
"${DC[@]}" ps

etape "5/5 Démarrage du site (Vite)"
cd frontend
if [ ! -d node_modules ]; then
  echo "Installation des dépendances (première fois seulement)"
  npm ci || { ko "npm ci a échoué."; exit 1; }
fi
ok "Ouvrez l'onglet Ports, puis le globe de la ligne 5173. Ctrl+C arrête le site (Docker continue)."
exec npm run dev
