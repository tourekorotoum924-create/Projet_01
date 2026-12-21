#!/bin/sh
# Durcissement d'un serveur Ubuntu/Debian qui héberge Sira Mathlab (docker compose).
# Sans risque à relancer. Chaque étape affiche ce qu'elle fait.
#
#   sudo sh deploy/harden-server.sh                      # pare-feu, mises à jour auto, fail2ban, .env, sauvegarde nocturne
#   sudo sh deploy/harden-server.sh --ssh-keys-only      # + SSH : clés seulement, pas de connexion root
#
# --ssh-keys-only n'est appliqué QUE si une clé SSH est déjà installée pour le compte qui lance sudo :
# sinon le script s'arrête avant, pour ne pas vous enfermer dehors. Gardez votre session SSH ouverte et
# testez une nouvelle connexion dans un autre terminal avant de la fermer.
set -eu

APP_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SSH_KEYS_ONLY=0
for arg in "$@"; do
  case "$arg" in
    --ssh-keys-only) SSH_KEYS_ONLY=1 ;;
    *) echo "Option inconnue : $arg" >&2; exit 2 ;;
  esac
done

if [ "$(id -u)" -ne 0 ]; then
  echo "À lancer avec sudo." >&2
  exit 1
fi
if ! command -v apt-get >/dev/null 2>&1; then
  echo "Ce script vise Ubuntu/Debian (apt-get introuvable)." >&2
  exit 1
fi

step() { printf '\n==> %s\n' "$1"; }

# Port SSH réellement utilisé (22 par défaut) : on ne coupe jamais l'accès en cours
SSH_PORT="$(sshd -T 2>/dev/null | awk '/^port /{print $2; exit}')"
SSH_PORT="${SSH_PORT:-22}"

# Vérification AVANT toute modification : --ssh-keys-only sans clé installée enfermerait l'administrateur dehors
if [ "$SSH_KEYS_ONLY" -eq 1 ]; then
  ADMIN_USER="${SUDO_USER:-root}"
  ADMIN_HOME="$(getent passwd "$ADMIN_USER" | cut -d: -f6)"
  if [ ! -s "$ADMIN_HOME/.ssh/authorized_keys" ]; then
    echo "Aucune clé dans $ADMIN_HOME/.ssh/authorized_keys pour $ADMIN_USER : rien n'a été modifié." >&2
    echo "Installez d'abord votre clé (ssh-copy-id depuis votre ordinateur), puis relancez." >&2
    exit 1
  fi
fi

step "Paquets : pare-feu, mises à jour automatiques, fail2ban"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y -qq ufw unattended-upgrades fail2ban >/dev/null

step "Pare-feu : SSH ($SSH_PORT), HTTP et HTTPS seulement"
ufw default deny incoming >/dev/null
ufw default allow outgoing >/dev/null
ufw allow "$SSH_PORT"/tcp >/dev/null
ufw allow 80/tcp >/dev/null
ufw allow 443/tcp >/dev/null
ufw allow 443/udp >/dev/null # HTTP/3
ufw --force enable >/dev/null
ufw status verbose | sed 's/^/    /'
echo "    Rappel : Docker publie ses ports en contournant ufw. Seul le service web doit avoir « ports: »."

step "Mises à jour de sécurité automatiques"
cat >/etc/apt/apt.conf.d/20auto-upgrades <<'EOF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOF
systemctl enable --now unattended-upgrades >/dev/null 2>&1 || true
echo "    activées (redémarrages éventuels : à planifier vous-même)"

step "fail2ban : blocage des attaques par force brute sur SSH"
cat >/etc/fail2ban/jail.d/sira-mathlab.conf <<EOF
[sshd]
enabled = true
port = $SSH_PORT
maxretry = 5
findtime = 10m
bantime = 1h
EOF
systemctl enable fail2ban >/dev/null 2>&1
systemctl restart fail2ban
echo "    actif (fail2ban-client status sshd)"

step "Secrets : .env lisible par le seul propriétaire"
if [ -f "$APP_DIR/.env" ]; then
  chmod 600 "$APP_DIR/.env"
  ls -l "$APP_DIR/.env" | sed 's/^/    /'
else
  echo "    pas de .env dans $APP_DIR (à créer depuis .env.example)"
fi

step "Sauvegarde nocturne de MongoDB (2 h 30, 14 jours gardés)"
# Crontab de root : la sauvegarde a besoin de docker
CRON_LINE="30 2 * * * cd $APP_DIR && ./scripts/backup.sh >> backups/backup.log 2>&1"
if crontab -l 2>/dev/null | grep -Fq "scripts/backup.sh"; then
  echo "    déjà planifiée"
else
  ( crontab -l 2>/dev/null; echo "$CRON_LINE" ) | crontab -
  echo "    planifiée : $CRON_LINE"
fi
echo "    Pensez à copier backups/ hors du serveur (autre machine ou stockage distant)."

if [ "$SSH_KEYS_ONLY" -eq 1 ]; then
  step "SSH : connexion par clé uniquement, pas de connexion root directe"
  cat >/etc/ssh/sshd_config.d/90-sira-mathlab.conf <<'EOF'
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
EOF
  if sshd -t; then
    systemctl reload ssh 2>/dev/null || systemctl reload sshd
    echo "    appliqué. NE FERMEZ PAS cette session avant d'avoir réussi une nouvelle connexion par clé."
  else
    rm -f /etc/ssh/sshd_config.d/90-sira-mathlab.conf
    echo "    configuration SSH refusée par sshd -t : rien n'a été changé." >&2
    exit 1
  fi
else
  step "SSH : non modifié (relancez avec --ssh-keys-only une fois votre clé installée)"
fi

printf '\nTerminé.\n'
