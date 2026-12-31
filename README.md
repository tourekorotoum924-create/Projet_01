# Sira Mathlab : plateforme de cours et de quiz (FARM)

React + TypeScript + Chakra UI v3 · FastAPI · MongoDB · Redis · Caddy (HTTPS automatique)

## Architecture

```
Internet ──443──▶ Caddy (conteneur web) ──┬─ /            fichiers du frontend (cache long sur /assets)
                                          └─ /api/*  ──▶ FastAPI (conteneur api, réseau interne)
                                                          ├─ MongoDB  (utilisateur limité à sa base)
                                                          └─ Redis    (sessions, refresh tokens, limitation de débit)
```

Seul Caddy est exposé. L'API, MongoDB et Redis ne sont joignables que depuis le réseau Docker.
Frontend et API partagent le même domaine : pas de CORS, et les cookies `httpOnly` fonctionnent
sans réglage supplémentaire.

```
.
├── backend/
│   ├── app/
│   │   ├── main.py                 fabrique de l'application (docs désactivées en production)
│   │   ├── core/                   config, database, redis, security, permissions, lifespan,
│   │   │                           rate_limit, logging, middleware, errors
│   │   ├── routes/                 auth, users, courses, modules, lessons, quizzes, questions,
│   │   │                           attempts, enrollments, progress, certificates, payments, health
│   │   ├── schemas/                base, auth, user, course, module, lesson, quiz, quiz_attempt,
│   │   │                           question, enrollment, certificate, payment
│   │   └── services/               auth, user, course, module, lesson, quiz, question, quiz_grading,
│   │                               enrollment, progress, lesson_progress, certificate, payment,
│   │                               + access_service (droits), content_cleanup (cascade), grading (note)
│   ├── scripts/                    create_admin, migrate_v1, confirm_payment, check_imports
│   ├── tests/                      tests d'intégration (MongoDB et Redis réels)
│   └── Dockerfile, requirements*.txt, pyproject.toml
├── frontend/
│   ├── src/                        features/ (auth, courses, lessons, quizzes...), components/, app/
│   └── Dockerfile, Caddyfile, vite.config.ts, tsconfig.json, eslint.config.js, package.json
├── deploy/mongo/init-app-user.js   crée l'utilisateur MongoDB de l'API
├── scripts/backup.sh               sauvegarde compressée avec rotation
├── docker-compose.yml              production
├── docker-compose.dev.yml          MongoDB + Redis pour le développement
└── .github/workflows/ci.yml        lint, types, tests, build, images Docker
```

## Développement

### Démarrage rapide (une commande)

```bash
cd /workspaces/Projet_01          # ou la racine du dépôt
chmod +x scripts/start_dev.sh     # une seule fois
./scripts/start_dev.sh
```

Le script :

1. libère les ports 8000 et 5173 si un ancien serveur tourne encore (erreur `Address already in use`) ;
2. crée `backend/.env` depuis `.env.example` **seulement s'il n'existe pas** (il n'écrase jamais ton `.env`) ;
3. démarre MongoDB + Redis avec Docker si `MONGO_URI` pointe vers `localhost` (sinon il utilise Atlas) ;
4. installe les dépendances Python, et npm au premier lancement ;
5. lance l'API (http://localhost:8000/api/docs) et le frontend (http://localhost:5173, proxy `/api`).

**Ctrl+C** arrête les deux serveurs et libère les ports. Dans Codespaces, les URL sont dans l'onglet **Ports**.

### Premier lancement : configuration

```bash
cd backend
cp -n .env.example .env                                   # -n : n'écrase pas un .env existant
python -c "import secrets; print(secrets.token_urlsafe(48))"   # à coller dans JWT_SECRET_KEY
```

Dans `backend/.env`, vérifie au minimum :

| Variable | Exemple | Rôle |
|---|---|---|
| `MONGO_URI` | `mongodb://localhost:27017` ou l'URI Atlas | connexion à la base |
| `DATABASE_NAME` | `mathlabDB` | nom de la base |
| `JWT_SECRET_KEY` | valeur aléatoire de 48 caractères ou plus | signature des sessions |
| `REDIS_HOST` | `localhost` | sessions et limitation de débit |

Ne lance jamais `cp .env.example .env` sur un `.env` déjà rempli : tes valeurs seraient perdues.

### Premier lancement : comptes

```bash
cd backend
python -m scripts.create_admin admin@exemple.com admin          # premier administrateur (mot de passe masqué)
python -m scripts.set_role prof@exemple.com instructor          # donner le rôle formateur à un compte inscrit
python -m scripts.set_password admin@exemple.com                # mot de passe oublié (saisie masquée)
python -m scripts.seed_arithmetique prof@exemple.com --publish  # charger le cours d'arithmétique
```

Pendant la saisie d'un mot de passe, rien ne s'affiche : c'est normal, tape-le puis Entrée.
Après un changement de rôle, la personne doit se reconnecter.

### Démarrage manuel (sans le script)

```bash
docker compose -f docker-compose.dev.yml up -d          # MongoDB + Redis (si base locale)
cd backend && pip install -r requirements-dev.txt
cp -n .env.example .env                                 # puis éditer
uvicorn app.main:app --reload                           # http://localhost:8000/api/docs
cd ../frontend && npm ci && npm run dev                 # http://localhost:5173 (proxy /api)
```

### Dépannage

| Erreur | Cause | Solution |
|---|---|---|
| `[Errno 98] Address already in use` | un ancien uvicorn tourne encore | `kill -9 $(lsof -t -i :8000)` ou relancer le script |
| `Could not import module "main"` | mauvais chemin d'application | `uvicorn app.main:app --reload`, depuis `backend/` |
| `401` sur `/api/auth/login` | mauvais mot de passe ou compte absent | `python -m scripts.set_password <email>` |
| Pas de bouton « Nouveau cours » | le compte n'est pas formateur | `python -m scripts.set_role <email> instructor`, puis se reconnecter |

Tests : `./scripts/test_all.sh` lance tout (imports, lint, pytest, API réelle, frontend, build) ;
`cd backend && pytest` (MongoDB et Redis doivent tourner) · `cd frontend && npm test` pour une partie seulement.
`src/components/ui/` ne contient que `provider.tsx` (le fournisseur Chakra UI et le thème) : les autres
extraits de `npx @chakra-ui/cli snippet add` ne sont pas utilisés. Les captures d'écran sont dans `docs/`.

## Premier déploiement

Prérequis : un serveur avec Docker, un nom de domaine pointant vers lui, les ports 80 et 443 ouverts.

```bash
cp .env.example .env && nano .env            # remplir TOUTES les valeurs (voir les commentaires)
docker compose build
docker compose up -d mongo redis

# Base existante ? Simulation puis application (e-mails en minuscules, rapport des doublons)
docker compose run --rm api python -m scripts.migrate_v1
docker compose run --rm api python -m scripts.migrate_v1 --apply

docker compose up -d
docker compose exec api python -m scripts.create_admin admin@exemple.com admin
curl -fsS https://VOTRE_DOMAINE/api/health   # {"status":"ok","mongo":true,"redis":true}
```

L'inscription publique ne crée que des étudiants : le premier administrateur se crée avec le
script ci-dessus, puis promeut les formateurs depuis l'interface (Utilisateurs).

Comptes privilégiés, en résumé :

| Besoin | Comment |
|---|---|
| Premier administrateur | `python -m scripts.create_admin <email> <nom>` (le mot de passe est saisi sans affichage, ou lu dans `ADMIN_PASSWORD`) |
| Formateur | la personne s'inscrit normalement, puis un administrateur choisit « Formateur » dans **Utilisateurs** |
| Mot de passe perdu, sans e-mail configuré | `python -m scripts.set_password <email>` |
| Promouvoir un compte existant sans interface | `python -m scripts.set_role <email> <student\|instructor\|admin>` |

Un changement de rôle ferme les sessions du compte : la personne se reconnecte pour que le nouveau rôle s'applique.

L'API refuse de démarrer en production si `COOKIE_SECURE` est désactivé, si `ALLOWED_HOSTS` ou
`CORS_ORIGINS` contient `*`, ou si `REDIS_PASSWORD` est vide.

## Exploitation

| Tâche | Commande |
|---|---|
| Logs de l'API (JSON, un événement par ligne) | `docker compose logs -f api` |
| Mise à jour | `git pull && docker compose build && docker compose up -d` |
| Sauvegarde | `./scripts/backup.sh` (cron conseillé : chaque nuit) |
| Restauration | voir le bas de `scripts/backup.sh` |
| État des services | `docker compose ps` (les healthchecks sont intégrés) |

Chaque requête porte un `X-Request-ID` repris dans les logs : un utilisateur qui signale une erreur
500 peut vous donner cet identifiant. Testez la restauration d'une sauvegarde AVANT d'en avoir besoin.

## Règles métier implémentées côté serveur

- **Cours** : créé en brouillon (inactif) ; le public ne voit que les cours actifs, le formateur voit aussi les siens,
  l'administrateur voit tout. Un formateur ne modifie que ses propres cours, modules, leçons, quiz et questions.
  Un cours qui a des inscrits ne peut pas être supprimé (on le désactive).
- **Contenu** : la liste des leçons n'expose que titres et durées ; le contenu, les quiz et les questions
  sont réservés aux inscrits, au formateur propriétaire et aux administrateurs.
- **Quiz** : correction faite par le serveur (`services/grading.py`), nombre de tentatives limité par
  `max_attempts`, bonnes réponses jamais envoyées aux étudiants.
- **Fin de cours** : toutes les leçons terminées ET tous les quiz actifs réussis, alors l'attestation est
  délivrée automatiquement (numéro `SM-ANNÉE-XXXXXXXX`, vérifiable publiquement sur `/api/certificates/verify/{numéro}`).
- **Comptes** : le dernier administrateur actif ne peut être ni supprimé, ni rétrogradé, ni désactivé ;
  désactiver, supprimer ou changer le rôle d'un compte coupe ses sessions.

## Cours « Arithmétique dans ℤ : Terminale C » (prêt à charger)

8 chapitres, 38 leçons, 8 quiz (37 questions). Chaque chapitre suit la structure pédagogique de la plateforme :
leçons théoriques, exemples résolus pas à pas, exercices corrigés avec indices (facile, moyen, avancé), défis
Bronze, Argent et Or, quiz auto-corrigé. Le chapitre 8 contient une fiche de méthodes, une étude de cas (clé de contrôle
d'un ISBN-10) et l'examen final (20 minutes, 2 tentatives, seuil de 70 %).

```bash
cd backend
python -m scripts.seed_arithmetique --dry-run                    # contrôle les données, sans base
python -m scripts.seed_arithmetique prof@exemple.com --publish   # crée et publie le cours
```

Le compte indiqué doit être formateur ou administrateur. Sans `--publish`, le cours reste en brouillon.
Les affirmations numériques du cours sont vérifiées par le calcul dans `tests/test_course_math.py`.
Contenu dans `backend/scripts/data/arithmetique_terminale_c/` (un fichier par chapitre) : les vidéos s'ajoutent
via le champ `video_url` de chaque leçon, avant le chargement.

## Espace formateur (`/studio`)

Réservé aux formateurs et aux administrateurs (lien « Espace formateur » dans le menu) :

1. **Mes cours** : liste des cours (brouillons compris) et création d'un cours.
2. **Éditeur de cours** : modification des informations, publication (brouillon ou actif), suppression,
   puis programme : ajout et suppression de modules, de leçons et de quiz.
3. **Éditeur de quiz** : réglages (seuil de réussite, tentatives, durée, activation) et questions à choix
   avec leur bonne réponse (2 à 6 choix, points, explication). Les règles de validation sont les mêmes que
   côté serveur (`features/studio/validation.ts`, testé dans `validation.test.ts`).

Les modules et les leçons ne se modifient pas après création (le backend n'expose que création et suppression).

## Classes et tableau de bord enseignant (`/enseigner/classes`)

Un enseignant (formateur ou administrateur) regroupe ses élèves en **classes** et suit leur progression.

1. **Classes et suivi** → **Nouvelle classe** : nom, description, cours suivis (ses cours, ou des cours publiés du catalogue).
2. Il donne aux élèves le **code d'invitation** (6 caractères, par exemple `KYS-XQF`, sans 0/O ni 1/I/L).
   **Nouveau code** invalide l'ancien ; une classe **archivée** n'accepte plus personne.
3. L'élève ouvre **Mes classes** (`/classes`), saisit le code, puis s'inscrit aux cours de la classe comme
   d'habitude. Rejoindre une classe ne donne **aucun accès gratuit** : un cours payant reste payant.
4. Le **tableau de bord** de la classe montre, pour les seuls élèves de la classe :
   - un statut par élève, ceux à aider en premier : **En difficulté** (moyenne aux quiz sous 50 %),
     **Inactif** (rien depuis 7 jours), **Pas commencé** (inscrit à aucun cours de la classe), **Régulier** ;
   - progression, quiz réussis / passés, moyenne, dernière activité ;
   - la réussite par chapitre et les questions les plus ratées, avec un lien vers la leçon.

L'enseignant peut retirer un élève ; l'élève peut quitter la classe. Supprimer une classe ne touche ni aux
inscriptions ni aux résultats des élèves. Seuils dans `backend/app/services/classroom_stats.py`
(`INACTIVE_DAYS`, `STRUGGLING_SCORE`).

API : `POST/GET /api/classrooms/`, `GET/PUT/DELETE /api/classrooms/{id}`, `POST /api/classrooms/{id}/code`,
`DELETE /api/classrooms/{id}/students/{user_id}`, `GET /api/classrooms/{id}/dashboard` (enseignant) ;
`POST /api/classrooms/join`, `GET /api/classrooms/mine`, `POST /api/classrooms/{id}/leave` (élève).
Collections `classrooms` et `classroom_members` (index créés au démarrage).

## Bilan de la semaine : SMS aux parents, e-mail aux enseignants

**Parents** (page « Bilan aux parents », `/parents`) : l'élève saisit le numéro d'un parent ; le parent reçoit un SMS
avec un lien `/p/o/<jeton>` et doit **cliquer pour accepter** (ouvrir le lien ne suffit pas : les aperçus de liens des
messageries ne valident rien). Ensuite, chaque dimanche soir, un SMS court (alphabet GSM, 1 ou 2 SMS) :

    Sira Mathlab - Bilan de Awa : 4 lecon(s), 2 quiz réussi(s) sur 3. Progression 62%. A revoir : Congruences. Arret : https://…/p/s/<jeton>

Le lien d'arrêt marche sans compte. Un parent par élève ; un nouveau numéro invalide les anciens liens ; 3 invitations
par élève et par jour au plus, et les limites SMS par numéro et par jour (`SMS_DAILY_LIMIT`) s'appliquent.
Sans fournisseur SMS configuré (développement), le SMS est écrit dans les logs d'uvicorn et l'interface l'indique.

**Enseignants** : un e-mail par classe ouverte et non vide (élèves à suivre, chapitres difficiles, lien vers le
tableau de bord). Les comptes enseignants sans e-mail sont sautés.

**Envoi** : `python -m scripts.send_weekly_reports` (`--dry-run` pour voir les messages sans rien envoyer,
`--only parents|teachers`, `--force`, `--limit N`). Sans risque à relancer : un destinataire servi depuis moins de
6 jours est sauté. À planifier **chaque dimanche à 18 h UTC** (heure du Mali) :

- Render : *New → Cron Job*, même dépôt et mêmes variables d'environnement que l'API, dossier `backend`,
  commande `python -m scripts.send_weekly_reports`, planning `0 18 * * 0`.
- Serveur Docker : ligne de crontab `0 18 * * 0 cd /chemin/du/projet && docker compose exec -T api python -m scripts.send_weekly_reports`.

Code : textes dans `backend/app/services/weekly_reports.py` (purs, testés), contacts dans `parent_service.py`,
envoi dans `weekly_report_service.py` ; collection `parent_contacts`.

## Écoles sous licence et import des élèves (`/admin/ecoles`, `/ecole`)

**Administrateur de la plateforme** (Administration → « Écoles et licences ») : crée l'école (nom, ville, **places
élèves**, **date de fin de licence** incluse, **cours inclus**) puis nomme son directeur avec l'e-mail ou le téléphone
d'un compte existant. Le directeur reçoit le rôle de formateur (il doit se reconnecter).

**Directeur** (menu « Mon école ») :
1. **Importer les élèves** : fichier CSV (Excel « Enregistrer sous » → CSV ; séparateur `;` ou `,` ; encodage UTF-8 ou
   Windows-1252 reconnus). Colonnes : `Prénom ; Nom ; Classe` (obligatoires), `Téléphone de l'élève ; E-mail ;
   Téléphone du parent` (facultatives). Un modèle est téléchargeable depuis la page.
2. Le fichier est **contrôlé avant tout import** (rien n'est écrit) : lignes en erreur (numéro fixe ou invalide,
   doublon, compte d'une autre école), comptes existants rattachés, places restantes. L'import est **tout ou rien**.
3. À l'import, chaque nouvel élève reçoit un **identifiant** (`prenom.nom`, numéroté en cas d'homonyme) et un **mot de
   passe provisoire** (ex. `Kalo-Mesu-47`), valable **30 jours**. La **fiche des identifiants** (CSV) est téléchargée :
   à imprimer et distribuer. Réimporter le même fichier ne crée pas de doublon (élève retrouvé par téléphone, e-mail,
   ou nom + prénom + classe).
4. **Connexion des élèves importés** : bouton « Identifiant d'école » sur la page de connexion. À la première
   connexion, l'élève **doit choisir son propre mot de passe** : le serveur refuse toute autre action tant que ce n'est
   pas fait (`403 Password change required`). Provisoire expiré : le directeur clique « Nouveau mot de passe » sur la
   ligne de l'élève (aussi pour une fiche perdue). La colonne « Compte » montre qui s'est déjà connecté.
5. **Téléphone de l'élève** (facultatif) : il n'est **pas** un identifiant de connexion ; il reste « en attente » et
   l'élève le confirme lui-même par code SMS (page Sécurité) s'il veut se connecter avec.
6. **Téléphone du parent** (facultatif, peut être le même pour des frères et sœurs) : sert au bilan du dimanche.
   Rien n'est envoyé à l'import ; le bouton « Envoyer les invitations par SMS » envoie **un SMS par numéro** (« Awa et
   Issa souhaitent… »), et l'accord du parent vaut pour tous ses enfants. Chaque bilan garde son lien d'arrêt.
7. **Ajouter des enseignants** (comptes existants) ; leurs nouvelles classes apparaissent dans « Mon école ».

L'identifiant ne sert à se connecter que pour les comptes créés par une école (les pseudos des autres comptes sont
visibles, par exemple dans le classement, et ne doivent pas servir d'identifiant).

**Licence** : tant qu'elle court, les membres de l'école s'inscrivent **gratuitement** aux cours inclus
(`via_licence`) ; à son expiration l'accès à ces cours s'arrête (402), comme un abonnement terminé. Retirer un membre
garde son compte et ses résultats, mais lui retire l'accès de la licence.

Code : `backend/app/services/organization_service.py`, `school_import.py` (lecture du CSV, pure), `licence.py`.

## Quiz chronométrés

Si un quiz a une durée (`time_limit`, en minutes), l'étudiant clique d'abord sur « Commencer » : le serveur enregistre
l'heure limite (`POST /api/attempts/{quiz}/start`). Une remise après l'heure limite (marge réseau de
`QUIZ_TIME_GRACE_SECONDS`, 15 s par défaut) est refusée et la tentative est comptée. Recharger la page reprend la tentative
en cours sans remettre le chronomètre à zéro. À la fin du temps, le navigateur envoie d'office les réponses données.
Sans durée, le quiz fonctionne comme avant.

## E-mails

Vérification d'adresse (à l'inscription, bandeau « Renvoyer l'e-mail »), mot de passe oublié, attestation obtenue et
paiement confirmé. Les liens sont à usage unique et expirent (48 h pour la vérification, 1 h pour la réinitialisation) ;
une réinitialisation ferme toutes les sessions.

Configuration (dans `.env`) :

- **Recommandé : API HTTP de Brevo.** `BREVO_API_KEY` (dans Brevo : Paramètres > SMTP & API > onglet « Clés API » ;
  c'est une clé API, pas la clé SMTP) et `SMTP_FROM` (expéditeur vérifié dans Brevo, ex. `Sira Mathlab <no-reply@ton-domaine>`).
  Un simple appel HTTPS : pas de port SMTP bloqué par l'hébergeur. En cas de panne passagère (réseau, 429, 5xx),
  un second essai est fait, puis le SMTP sert de secours s'il est configuré.
- **SMTP** : `SMTP_HOST`, `SMTP_PORT` (587 STARTTLS ou 465 SSL), `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`.
- `EMAIL_PROVIDER` : `auto` (par défaut : Brevo si la clé est présente, sinon SMTP), `brevo`, `smtp` ou `log`.

`PUBLIC_URL` (https en production) est fixé par `docker-compose.yml` à partir de `DOMAIN`.
Sans fournisseur, rien ne part : en développement l'e-mail, lien compris, s'affiche dans la console d'uvicorn.
Pour une bonne délivrabilité, configure SPF et DKIM sur le domaine de l'expéditeur chez ton fournisseur d'e-mail.

## Compte par numéro de téléphone (SMS)

À l'inscription, l'élève donne une adresse e-mail **ou** un numéro de téléphone (Mali, 8 chiffres). Avec un numéro,
un code à 6 chiffres est envoyé par SMS ; le compte s'ouvre quand le code est saisi. Ensuite, connexion avec le numéro
et le mot de passe. « Mot de passe oublié » propose aussi un code par SMS. Dans « Sécurité », chacun peut ajouter,
changer ou retirer son numéro (le mot de passe est demandé ; un compte sans e-mail garde son numéro).

- Codes : valables 10 minutes, 5 essais, usage unique, seule leur empreinte est gardée (Redis).
- Anti-abus (chaque SMS coûte) : 1 SMS par minute et 5 par jour pour un numéro, 10 demandes par heure et par IP,
  et `SMS_DAILY_LIMIT` SMS par jour au total.
- Un numéro n'appartient à un compte qu'après le code : personne ne peut « réserver » le numéro d'un autre.

Configuration : `ORANGE_SMS_CLIENT_ID` et `ORANGE_SMS_CLIENT_SECRET` (API « SMS Mali - Business » sur
developer.orange.com ; la souscription est validée par l'équipe Orange Mali). Sans eux, aucun SMS ne part :
en développement le code s'affiche dans la console d'uvicorn.

## Abonnement mensuel

`SUBSCRIPTION_PRICE` (0 = désactivé) et `SUBSCRIPTION_PERIOD_DAYS` (30). Un abonné actif s'inscrit aux cours payants sans les
acheter ; son accès à ces cours s'arrête à l'expiration et revient au renouvellement. Les cours achetés à l'unité ne sont
pas concernés. Le paiement suit le même circuit que les cours (voir ci-dessous) : renouveler avant la fin ajoute 30 jours
à la date d'expiration actuelle.

## Paiement mobile (Orange Money, Moov Money)

Parcours sans prestataire en ligne, utilisable dès maintenant :
1. Renseigne `ORANGE_MONEY_NUMBER` et/ou `MOOV_MONEY_NUMBER` (numéros marchands) dans `.env`. Sans numéro, un « mobile money » générique est proposé.
2. L'acheteur choisit son opérateur, voit le montant et le numéro, envoie l'argent, puis saisit la **référence reçue par SMS** et son numéro (page « Mes paiements »). Une référence ne sert qu'une fois.
3. L'administrateur ouvre **Paiements à confirmer** (`/admin/payments`), compare avec son compte marchand et confirme : l'accès s'ouvre (cours ou abonnement) et l'acheteur reçoit un e-mail.

Avec un agrégateur de paiement (confirmation automatique) : définis `PAYMENT_WEBHOOK_SECRET` (32 caractères ou plus) et fais pointer le prestataire vers `POST /api/payments/webhook`.
Le corps est du JSON `{"transaction_id": "...", "status": "success" | "failed", "amount": 5000}` ; l'en-tête `X-Signature` contient le HMAC-SHA256 hexadécimal du corps brut avec ce secret. Signature fausse : 401 ; montant différent de celui attendu : 409 ; rejeu : sans effet.
**Ce format est générique** : chaque prestataire a ses propres champs et son propre mode de signature. Il faut adapter `PaymentWebhook` et `verify_signature` à la documentation du prestataire retenu (je n'en ai pas la spécification).

## Paiement en ligne (CinetPay) et rappels de renouvellement

**Paiement en ligne** : avec `CINETPAY_API_KEY`, `CINETPAY_SITE_ID` et `CINETPAY_SECRET_KEY` (back-office CinetPay >
Intégrations), chaque paiement en attente affiche « Payer en ligne (Orange Money, Moov) ». L'acheteur paie sur la page
CinetPay puis revient sur « Mes paiements » ; l'accès s'ouvre tout seul. Sans ces variables, rien ne change : transfert
et confirmation manuelle comme avant (le transfert reste aussi proposé à côté du paiement en ligne).

- Notification : CinetPay appelle `POST /api/payments/cinetpay/notify` (formulaire + en-tête `x-token`, HMAC-SHA256
  vérifié avec la clé secrète). Le statut n'est **jamais** lu dans la notification ni dans le navigateur : il est
  demandé à l'API de vérification de CinetPay (`/v2/payment/check`), puis le montant est comparé au montant attendu.
- Au retour (`/payments?paiement=<id>`), la page appelle `POST /api/payments/{id}/sync`, qui fait la même vérification :
  le paiement est reconnu même si la notification arrive en retard ou se perd.
- Chaque clic crée une nouvelle transaction CinetPay ; toutes restent rattachées au paiement.
- CinetPay exige pour le franc CFA un **montant multiple de 5** : un prix comme 2 502 F est refusé (409).
- **Tester sans argent (développement)** : `CINETPAY_SIMULATION=true` dans `backend/.env`, sans aucune clé. « Payer en
  ligne » ouvre alors une page de paiement factice (`/paiement-test/…`) avec trois boutons : paiement réussi, refusé, ou
  laissé en attente. Tout le reste du parcours est le vrai (vérification, confirmation, ouverture de l'accès, retour sur
  « Mes paiements »). Ce mode est refusé au démarrage en production. Tests automatiques :
  `pytest tests/test_online_payment.py tests/test_payment_simulation.py`.
- CinetPay ne fournit pas de numéro de test public : le premier vrai essai se fait avec un petit montant réel.

**Renouvellement** : le mobile money ne permet pas le prélèvement automatique. `python -m scripts.send_renewal_reminders`
prévient l'abonné `RENEWAL_REMINDER_DAYS` jours (3 par défaut) avant la fin, puis le jour où l'abonnement se termine,
par SMS (numéro vérifié) ou sinon par e-mail, avec le lien vers « Mes paiements ». Un rappel par échéance ; à planifier
chaque jour (Render : Cron Job `0 9 * * *`). `--dry-run` affiche sans envoyer.

## Paiements : confirmation manuelle

Sans prestataire en ligne, `POST /api/payments/` crée un paiement « pending » (montant lu dans le prix du cours).
Quand l'argent est reçu, un administrateur le confirme, ce qui inscrit la personne au cours (ou active/prolonge son abonnement) :

```bash
docker compose exec api python -m scripts.confirm_payment --list
docker compose exec api python -m scripts.confirm_payment <payment_id>
```

La route `POST /api/payments/{id}/confirm` (administrateur) fait la même chose ; pour un prestataire,
appelle `confirm_payment()` depuis son webhook après avoir vérifié la signature.

## Édition des leçons, formules, indices

- `PUT /lessons/{id}` et `PUT /modules/{id}` : modification par le formateur propriétaire (ou l'admin). Un module ne change pas de cours ; `video_url: null` retire la vidéo.
- Dans `/studio` : boutons « Modifier » sur chaque module et chaque leçon, avec aperçu du rendu.
- Contenu des leçons : formules LaTeX `$x^2$` (ligne) et `$$x^2$$` (bloc), rendues par KaTeX. Lignes `Indice 1 : …` dévoilées une à une ; tout ce qui suit `—— SOLUTION ——` est masqué jusqu'au clic (jusqu'au prochain EXERCICE, DÉFI ou EXEMPLE). Les leçons existantes fonctionnent sans changement.
- Après `git pull` : `cd frontend && npm install` (nouvelle dépendance `katex`).

## Tutoriels pas à pas (`/tutoriels`)

Steppers interactifs et exercices guidés pour les quatre cours de Terminale C (Algèbre, Analyse, Arithmétique,
Géométrie) : l'élève calcule chaque étape, l'application vérifie et donne une aide ciblée en cas d'erreur (indice au
2ᵉ essai raté). Pages accessibles aux utilisateurs connectés, lien « Tutoriels » dans l'en-tête.

### Steppers interactifs

| Chemin (`/tutoriels/…`) | Contenu |
|---|---|
| `pgcd/bezout` | Algorithme d'Euclide et identité de Bézout (tableau, remontée, matrices) |
| `congruence/classmodulo` | Classe modulo n |
| `congruence/proof` | Montrer que a ≡ b (mod n), ou a ≢ b |
| `congruence/periodicite` | Puissances modulo n : périodicité et exponentiation rapide |
| `congruence/fermatmethods` | Petit théorème de Fermat et corollaire |
| `congruence/modular-equation` | Équation a·x ≡ b (mod n) : essais, inverse, diophantienne |
| `congruence/eqmodulaire` | Équation a·x ≡ b (mod n) par Euclide étendu |
| `congruence/inversemodulon` | Inverse modulo n |
| `complexes/transformations` | Explorateur : translation, homothétie, rotation, similitude, symétries (points déplaçables) |
| `complexes/image` | Image d'un point par une translation, une rotation ou une homothétie, pas à pas |
| `complexes/nature` | Nature et éléments caractéristiques de z′ = az + b, pas à pas |

- Code : `frontend/src/features/tutorials/` (catalogue `catalog.ts`, pages chargées à la demande `routes.ts`,
  calculs purs testés dans `__tests__/`). Ajouter un stepper : une entrée dans `catalog.ts` et `routes.ts`, et dans
  `KNOWN_TUTORIALS` côté backend.
- La progression de chaque stepper est gardée dans le navigateur (localStorage).

### Exercices guidés (un chapitre par page)

Chaque exercice et défi des chapitres ci-dessous est découpé en étapes vérifiées : nombre exact ou approché
(`-1/2`, `√3/2`, `ln(5)`, `0,75`), expression en x comparée en plusieurs points (`-7/(x-3)^2`, `3e^(-2x)`, primitive à
une constante près), complexe, QCM, ou étape de démonstration à comparer avec la correction. Indice à la demande ou
après deux erreurs, réponse proposée après trois. La plupart des chapitres proposent aussi un « exercice au hasard ».
`/tutoriels/<chapitre>?ex=ex2` ouvre directement l'exercice 2 (`ex1`…`ex3`, `bronze`, `argent`, `or`).

| Chemin (`/tutoriels/…`) | Cours | Chapitre |
|---|---|---|
| `algebre/second-degre` | Algèbre | Polynômes et équations du second degré |
| `algebre/complexes-algebrique` | Algèbre | Nombres complexes : forme algébrique |
| `algebre/complexes-exponentielle` | Algèbre | Nombres complexes : forme trigonométrique et exponentielle |
| `algebre/suites` | Algèbre | Suites numériques et récurrence |
| `algebre/matrices` | Algèbre | Matrices et systèmes linéaires |
| `algebre/statistiques` | Algèbre | Statistiques descriptives et ajustement affine |
| `algebre/variables-aleatoires` | Algèbre | Variables aléatoires et loi binomiale |
| `algebre/matrices-3x3` | Algèbre | Matrices carrées d'ordre 3 |
| `algebre/lois-continues` | Algèbre | Lois de probabilité continues |
| `analyse/limites` | Analyse | Limites et continuité |
| `analyse/derivation` | Analyse | Dérivation et applications |
| `analyse/ln-exp` | Analyse | Logarithme et exponentielle |
| `analyse/integration` | Analyse | Intégration |
| `analyse/equations-differentielles` | Analyse | Équations différentielles |
| `analyse/etude-fonctions` | Analyse | Étude de fonctions et convexité |
| `geometrie/produit-scalaire` | Géométrie | Produit scalaire dans le plan |
| `geometrie/espace` | Géométrie | Géométrie dans l'espace |
| `geometrie/barycentres` | Géométrie | Barycentres |
| `geometrie/droites-cercles` | Géométrie | Droites et cercles du plan |
| `geometrie/coniques` | Géométrie | Coniques |
| `geometrie/similitudes-indirectes` | Géométrie | Similitudes planes indirectes |
| `arithmetique/division-euclidienne` | Arithmétique | Divisibilité et division euclidienne |
| `arithmetique/pgcd-ppcm` | Arithmétique | PGCD et PPCM : problèmes |
| `arithmetique/gauss` | Arithmétique | Théorème de Gauss et premiers entre eux |
| `arithmetique/nombres-premiers` | Arithmétique | Nombres premiers et décomposition |
| `arithmetique/diophantiennes` | Arithmétique | Équations diophantiennes : problèmes de monnaie |
| `arithmetique/numeration` | Arithmétique | Numération et changements de base |

- Code : `frontend/src/features/tutorials/Guided/` : lecteur d'expressions `expr.ts` (sans `eval`), vérification
  `types.ts`, page `GuidedPage.tsx`, exercices du cours `content/<cours>.ts`, exercices au hasard
  `generators/<cours>.ts`. Les réponses attendues s'écrivent comme l'élève les taperait ; le test
  `__tests__/guided.test.ts` vérifie qu'elles sont toutes lisibles et acceptées, et lance chaque générateur 300 fois.
- **Le contenu n'est pas dans les fichiers du site** : `content/` n'est importé par aucune page (un test le vérifie).
  `npm run export:guided` l'écrit dans `backend/app/data/guided_exercises.json`, que l'API sert aux comptes connectés
  (`GET /api/tutorials/guided/<chemin>`). **Après toute modification d'un fichier `content/*.ts`, relance
  `npm run export:guided` et commite le JSON** (sinon `npm test` échoue).
- Ajouter un chapitre : un `GuideContent` dans `content/<cours>.ts` (et éventuellement un générateur dans
  `generators/<cours>.ts`), une entrée « Exercices guidés » dans `catalog.ts`, `npm run export:guided`, puis une ligne
  dans `GUIDED` (`backend/scripts/data/tutorial_links.py`) et dans le `GUIDED_CHAPTERS` du cours.

### Bouton « Revoir la méthode pas à pas » dans les exercices

Dans les exercices corrigés et les défis, une ligne `Tutoriel : <chemin>` placée avant `—— SOLUTION ——` affiche, entre
« Besoin d'un indice ? » et « Afficher la solution », un bouton qui ouvre le stepper dans un nouvel onglet (l'élève
garde l'exercice sous les yeux). Un chemin inconnu n'affiche rien. Dans l'Espace formateur, le bouton « Tutoriel » de la
barre d'outils insère la ligne.

- La correspondance exercice → tutoriel est dans le `tutorials.py` de chaque cours : `LINKS` (exercices reliés à la
  main à un stepper) et `GUIDED_CHAPTERS` (numéro de chapitre → exercices guidés ; tous les autres exercices et défis
  du chapitre y renvoient, chacun vers son exercice). Les outils communs sont dans
  `backend/scripts/data/tutorial_links.py`. Les 152 exercices et défis des quatre cours ont leur bouton ; la table est
  appliquée à la création du cours et contrôlée par `validate()` et `tests/test_tutorial_links.py`.
  Pour un cours déjà en base : `docker compose exec api python -m scripts.add_tutorial_links --dry-run`, puis sans
  `--dry-run` (sans risque à relancer ; les exercices qui ont déjà une ligne « Tutoriel : » ne changent pas).

- Corriger le texte d'une leçon après la création du cours (tutoiement, formules en LaTeX…) : on modifie les données
  dans `backend/scripts/data`, en gardant le même découpage en lignes, et la table `scripts/data/lesson_updates.py`
  (lignes d'origine → lignes corrigées) porte la correction jusqu'aux cours déjà en base :
  `docker compose exec api python -m scripts.update_lesson_text --dry-run`, puis sans `--dry-run`. Une ligne n'est
  remplacée que si elle est restée identique au texte d'origine : ce qu'un enseignant a modifié dans l'Espace
  formateur est conservé (et signalé), comme les lignes « Tutoriel : ». Sans risque à relancer.

## Banque de sujets de bac (payante)

- Page `/sujets-bac` : sujets complets notés sur 20 (exercices + problème), originaux, couvrant les 29 notions du
  programme de Terminale C (`frontend/src/features/bac/programme.ts`). Pour chaque sujet : travail question par
  question (indices par paliers, réponses vérifiées, corrigé), mode examen chronométré (le début est enregistré au
  serveur, puis l'élève note sa copie avec le barème), version imprimable avec ou sans corrigé (PDF par le
  navigateur).
- Les sujets s'écrivent dans `frontend/src/features/bac/content/sujets/` (outils : `content/outils.ts`), puis
  `npm run export:bac` les écrit dans `backend/app/data/bac_subjects.json`, servi par l'API aux seuls ayants droit.
  Le test `bac.test.ts` vérifie barème, notions, réponses, indices, formules et fichier à jour.
- Accès : la banque est vendue comme un cours (champ `product: "bac_bank"`). Achat, abonnement ou licence d'école
  ouvrent l'accès ; formateurs et administrateurs y ont accès. Mise en vente :
  `docker compose exec api python -m scripts.seed_bac_bank prof@exemple.com 5000 --publish` (prix en F CFA,
  modifiable ensuite dans l'Espace formateur).
- Relecture : agents Claude Code `verificateur-maths`, `controleur-bareme` et `auditeur-programme` (`.claude/agents/`).

## Protection du contenu contre l'aspiration et l'entraînement d'IA

| Mesure | Où | Effet |
|---|---|---|
| `robots.txt` | `frontend/public/robots.txt` | Refuse l'accès aux robots d'entraînement (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, Bytespider…). Googlebot et les moteurs de recherche gardent les pages publiques. |
| Déclaration TDMRep (W3C) | en-tête `tdm-reservation: 1` (Caddy) et `/.well-known/tdmrep.json` | Réserve les droits de fouille de textes et de données (directive (UE) 2019/790, art. 4), que l'AI Act impose de respecter aux fournisseurs de modèles. |
| Blocage des robots d'IA | `frontend/Caddyfile` (`@aibots`) | Réponse 403 aux robots qui ignorent `robots.txt` (sauf sur `robots.txt` et `tdmrep.json`). Un robot qui ment sur son nom passe : c'est un complément. |
| Contenu derrière la connexion | API | Leçons : inscrits seulement. Exercices guidés : servis par `GET /api/tutorials/guided/<chemin>` aux comptes connectés, absents des fichiers publics `/assets`. |
| Limite de lecture par compte | `app/core/rate_limit.py` (`read_content`) | Leçons et exercices guidés confondus : au plus `CONTENT_READ_LIMIT` (120) lectures par `CONTENT_READ_WINDOW_SECONDS` (3 600 s) et par élève ; au-delà, réponse 429 et ligne « Limite de lecture dépassée : compte … » dans les logs. Formateurs et administrateurs ne sont pas limités. |

Repérer les comptes suspects : `docker compose logs api | grep "Limite de lecture dépassée"`.
Ajuster la limite : `CONTENT_READ_LIMIT` et `CONTENT_READ_WINDOW_SECONDS` dans `.env`, puis `docker compose up -d api`.
Restent en clair dans les fichiers du site : le code des steppers (méthodes de calcul) et quelques paramètres
d'exercices des steppers de nombres complexes.

## Gamification

Le serveur est seul juge : le navigateur n'envoie jamais de points.

| Action | XP |
|---|---|
| Leçon terminée | +10 |
| Quiz réussi (une fois par quiz) | +20 |
| Chapitre (module) terminé | +100 |

Chaque gain est unique par (utilisateur, type, objet) : refaire une leçon ou un quiz ne rapporte rien de plus.

- Niveaux : Débutant 0, Apprenti 100, Initié 300, Confirmé 700, Expert 1 500, Maître 3 000 XP.
- Badges (critères choisis par moi, à ajuster dans `gamification_rules.py`) : Premier Pas (1 leçon), Expert des Équations (10 quiz), Maître de l'Algèbre (1 cours terminé), Champion des Défis (3 quiz à 100 %), Persévérant (7 jours actifs), Mathématicien Confirmé (1 500 XP).
- Classements semaine (depuis lundi, UTC), mois civil et général. Seul le nom d'utilisateur est exposé.
- API : `GET /gamification/me`, `GET /gamification/leaderboard?period=week|month|all`. Page `/progress`.
- Non couvert, faute de suivi dans l'application : points vidéo (+15), exercice (+25), défi (+50).

## Cours de mathématiques fournis

| Clé | Cours | Contenu |
|---|---|---|
| `arithmetique` | Arithmétique dans ℤ : Terminale C | 8 chapitres, 38 leçons |
| `algebre` | Algèbre : Terminale C | polynômes, complexes (2 chapitres), suites, matrices 2×2 et 3×3, statistiques, variables aléatoires, lois continues (9 chapitres) |
| `analyse` | Analyse : Terminale C | limites, dérivation, ln/exp, intégration, équations différentielles, convexité (6 chapitres) |
| `geometrie` | Géométrie : Terminale C | produit scalaire, transformations, espace, barycentres, droites et cercles, coniques, similitudes directes et indirectes (7 chapitres) |
| `concours` | Préparation aux concours des grandes écoles scientifiques | inégalités, sommes et récurrences, dénombrement, méthodes, matrices et suites, accroissements finis (6 chapitres) |

Chaque chapitre : leçon, exemples résolus, exercices avec indices et solutions masquées, défis Bronze/Argent, quiz. Formules en LaTeX. Le dernier quiz de chaque cours est un examen final chronométré (2 tentatives, 70 %).

```bash
cd backend
python -m scripts.seed_course --dry-run                       # contrôle des données, sans base
python -m scripts.seed_course all prof@exemple.com --publish  # charge les cinq cours
python -m scripts.seed_course algebre prof@exemple.com        # un seul, en brouillon
```
Relançable sans danger : un cours déjà présent chez ce formateur est ignoré. Les résultats numériques des exercices ont été recalculés à part ; fais relire le contenu par un enseignant avant ouverture au public.

## Hypothèses à vérifier sur tes données

Les services sont écrits pour une base où :

1. `_id` est un `ObjectId` et les références (`module_id`, `course_id`, `user_id`, `quiz_id`...) sont des **chaînes** ;
2. `lesson_progress` contient un document par `(enrollment_id, lesson_id)` ;
3. les questions stockent `created_at` en texte ISO (le schéma `QuestionResponse` l'exige).

Si tes données existantes diffèrent (références en `ObjectId`, par exemple), convertis-les avant le premier démarrage.
Autres points : `PAYMENT_METHODS` (frontend) doit correspondre aux moyens de paiement réels ;
`bcrypt` est limité à `<5` à cause de passlib (voir requirements).

## Hors périmètre de cette livraison

- Prestataire de paiement en ligne (webhook, remboursement) et écran d'administration des paiements.
- Prélèvement automatique de l'abonnement (le renouvellement se fait par un nouveau paiement confirmé).

## Liste de contrôle avant ouverture au public

- [ ] `.env` absent de Git (`git log --all -- .env` ne renvoie rien), secrets générés aléatoirement
- [ ] Tests backend et frontend verts en CI
- [ ] `docker compose ps` : tous les services « healthy »
- [ ] HTTPS valide, redirection HTTP vers HTTPS (automatique avec Caddy)
- [ ] Un compte étudiant ne peut ni créer de cours, ni lire un autre utilisateur (couvert par les tests)
- [ ] `/api/docs` renvoie 404 en production
- [ ] Sauvegarde nocturne planifiée ET restauration testée
- [ ] Pare-feu : seuls 22, 80 et 443 ouverts
- [ ] Mises à jour de sécurité du serveur et des images (`docker compose pull && build --pull`)
- [ ] Serveur durci (voir « Sécuriser le serveur » ci-dessous) et `.env` en `chmod 600`
- [ ] Copie des sauvegardes hors du serveur (autre machine ou stockage distant), chiffrée

## Sécurité de l'application

Déjà en place : mots de passe bcrypt ; jetons JWT signés (PyJWT, algorithme imposé) dans des cookies `httpOnly`,
`Secure`, `SameSite=Lax` ; sessions révocables dans Redis, rotation du jeton de rafraîchissement avec détection de
réutilisation ; limitation des tentatives (connexion, inscription, mot de passe oublié, contact, IA) ; rôles vérifiés
côté serveur ; contenu des cours réservé aux inscrits ; en-têtes de sécurité et CSP stricte (Caddy) ; refus de
démarrer en production avec une configuration dangereuse ; API, MongoDB et Redis non exposés.

Renforcements récents :

| Point | Changement |
|---|---|
| Bibliothèque JWT | `python-jose` (failles connues sans correctif) remplacée par `PyJWT` ; `exp`, `sub` et `type` obligatoires ; jetons non signés ou d'un autre algorithme refusés |
| Changement d'adresse e-mail | Le mot de passe actuel est exigé (une session volée ne suffit plus à détourner le compte par « mot de passe oublié ») ; la nouvelle adresse doit être reconfirmée ; l'ancienne est prévenue ; les autres sessions sont fermées |
| Liens de vérification | Liés à l'adresse : un ancien lien ne confirme pas une adresse changée depuis |
| Vidéo des leçons | Adresse `https://` uniquement (plus de `javascript:` ni `data:`) |
| Taille des requêtes | Limitée à 2 Mo par Caddy |
| En-têtes | `Cross-Origin-Opener-Policy` et `Cross-Origin-Resource-Policy` : `same-origin` |
| Dépendances | KaTeX 0.19 et Vitest 4 : `npm audit` ne signale plus aucune vulnérabilité ; `pip-audit` non plus côté API |
| Sauvegardes | Créées lisibles par le seul propriétaire (`umask 077`) |

### Double authentification (2FA)

Page « Sécurité » (`/security`) pour tout compte : activation par QR code avec une application
d'authentification (Google Authenticator, Microsoft Authenticator, FreeOTP, Aegis…), 10 codes de secours à usage
unique, nouveaux codes, désactivation (mot de passe + code). Une fois activée, la connexion demande le code après le
mot de passe (`POST /api/auth/2fa/login`, 5 essais, puis compte bloqué 15 minutes comme pour le mot de passe).

- **Administrateurs** : la 2FA est obligatoire en production (`REQUIRE_ADMIN_2FA`, vrai par défaut quand
  `ENVIRONMENT=production`). Un administrateur connecté sans 2FA n'a que les droits d'un formateur et voit un bandeau
  qui l'envoie sur la page « Sécurité » ; dès l'activation, ses droits reviennent sans se reconnecter.
- **Téléphone et codes de secours perdus** : un autre administrateur clique « Réinitialiser la 2FA » dans la page
  « Utilisateurs » ; pour le seul administrateur : `docker compose exec api python -m scripts.reset_2fa <email>`.
- Codes TOTP (RFC 6238) calculés sans dépendance (`app/services/totp.py`) ; un code ne sert qu'une fois ; seules les
  empreintes des codes de secours sont gardées.

## Sécuriser le serveur

Script à lancer une fois sur le serveur (Ubuntu/Debian), depuis le dossier du dépôt, sans risque à relancer :

```bash
sudo sh deploy/harden-server.sh                  # pare-feu, mises à jour auto, fail2ban, .env en 600, sauvegarde nocturne
sudo sh deploy/harden-server.sh --ssh-keys-only  # en plus : SSH par clé seulement, pas de root (si votre clé est installée)
```

Ce que fait le script, si vous préférez le faire à la main :

```bash
ufw default deny incoming && ufw allow OpenSSH && ufw allow 80 && ufw allow 443/tcp && ufw allow 443/udp && ufw enable
apt install -y unattended-upgrades && dpkg-reconfigure -plow unattended-upgrades
apt install -y fail2ban && systemctl enable --now fail2ban
chmod 600 /opt/sira-mathlab/.env
```

SSH : connexion par clé uniquement. Dans `/etc/ssh/sshd_config`, mettre `PasswordAuthentication no` et
`PermitRootLogin no`, puis `systemctl reload ssh`. Faites-le **après** avoir vérifié que la connexion par clé marche.
Docker publie ses ports en contournant `ufw` : seul le service `web` en publie (80/443), ne pas ajouter de `ports:`
à `mongo`, `redis` ou `api`.

## Mode faible débit (PWA)

- `frontend/public/sw.js` : service worker (production uniquement). Cache d'abord pour `/assets/*`; réseau d'abord (3 s) puis copie locale pour `/api/courses|modules|lessons`. Jamais de cache pour auth, paiements, quiz, progression. Le cache de données est effacé à la déconnexion.
- Réglage « Économie de données » (pied de page) : vidéos non préchargées. Activé d'office si le navigateur signale Save-Data ou une connexion 2G.
- Installable sur téléphone (`manifest.webmanifest`). Les icônes PNG 192/512 peuvent être ajoutées pour certains navigateurs.

## Suivi des erreurs par chapitre

`GET /api/gamification/weak-points` : par chapitre, réponses, erreurs, taux d'erreur et questions encore fausses à la dernière tentative, avec les leçons à relire. La page « Ma progression » affiche désormais les parcours de remédiation (ci-dessous).

## Remédiation automatique (`/retravailler`)

Un chapitre est **à retravailler** tant qu'au moins une de ses questions de quiz est fausse à la **dernière** réponse de
l'élève. Rien à configurer : tout est recalculé à partir des tentatives. Chaque chapitre a son parcours en 4 étapes :

1. **Relire la leçon** liée aux questions ratées (validée quand l'élève l'ouvre, ou « C'est fait »).
2. **Revoir la méthode pas à pas** : les tutoriels cités par les lignes `Tutoriel : <chemin>` des leçons du chapitre
   (3 au plus ; étape absente si le chapitre n'en a pas).
3. **Refaire les questions ratées**, sans note : réponse vérifiée par le serveur une question à la fois (la bonne
   réponse n'est jamais envoyée), explication après une bonne réponse ou deux essais ratés. Ne consomme **aucune**
   tentative du quiz.
4. **Repasser le quiz** (tentatives restantes affichées). Quand les questions ratées sont justes, le chapitre est
   **consolidé** ; s'il est raté de nouveau plus tard, le parcours repart de zéro.

Où l'élève le voit : menu « À retravailler », « Ma progression », et un bouton « Retravailler … » sous le résultat d'un
quiz. L'enseignant voit, dans le tableau de bord de classe, les chapitres que chaque élève doit retravailler.

API (élève connecté, ses propres données seulement) : `GET /api/remediation/`, `GET /api/remediation/{chapitre}`,
`POST /api/remediation/{chapitre}/steps/{lesson|tutorial}`, `POST /api/remediation/{chapitre}/practice`.
Règles pures dans `backend/app/services/remediation.py` ; progression dans la collection `remediation_progress`.

## Espace formateur (`/studio`)

- **Cours** : création, modification, duplication (`POST /courses/{id}/duplicate` : copie en brouillon des chapitres, leçons, quiz et questions, sans inscrits), publication/brouillon, archivage (`PATCH /courses/{id}/archive|unarchive` : retiré du catalogue, données conservées, republication après restauration).
- **Droits** : un formateur n'accède qu'à ses cours ; un administrateur à tous.
- **Statistiques** (`/studio/courses/{id}/analytics`) : inscrits, taux d'achèvement, note moyenne, réussite par chapitre, 10 questions les plus ratées (min. 2 réponses) avec lien vers la leçon, résultats par quiz, progression des apprenants (nom d'utilisateur seulement).
- **Banque de questions** : dans l'éditeur de quiz, copie de questions de vos autres quiz (`/studio/bank`, `.../questions/from-bank`).
- **Éditeur LaTeX** : barre de symboles (fractions, racines, sommes, intégrales, matrices, indices/solutions) et aperçu en direct ; les quiz affichent aussi les formules.
- **Générateur d'exercices IA** : définir `ANTHROPIC_API_KEY` (et `AI_MODEL`) côté serveur. Les questions générées sont validées (4 options distinctes, bonne réponse dans les options), présentées en brouillon, et enregistrées seulement après relecture. 20 générations par heure et par IP. Sans clé : fonction désactivée.

## Site vitrine (logo, présentation, blog, témoignages, publicités, contact)

- **Pages publiques** : `/` (accueil), `/about` (présentation, contact, témoignages), `/blog`, `/blog/:slug`, `/contact`.
- **Administration** (`/admin/site`, admin seulement) : identité et contact (logo, nom, slogan, présentation, e-mail, téléphone, adresse, Facebook, WhatsApp), publicités, articles, témoignages, messages reçus.
- **Logo** : PNG/JPEG/WebP/SVG ≤ 300 Ko, enregistré dans la base (data URI), aucun stockage de fichiers à gérer.
- **Publicités** : titre, texte, image et lien en https uniquement (les schémas `javascript:` ou `data:` sont refusés), emplacements « accueil » et « catalogue », ouvertes dans un nouvel onglet avec `rel="sponsored"`.
- **Blog** : texte avec formules LaTeX (même éditeur que les leçons), brouillon/publié, adresse (slug) générée du titre. Aucun HTML venant du contenu n'est interprété.
- **Témoignages** : un élève connecté en propose un (un seul), visible seulement après validation par l'admin. L'admin peut aussi en ajouter (avec l'accord de la personne).
- **Contact** : formulaire public limité à 5 envois par heure et par IP, champ piège anti-robots. Les messages arrivent dans « Messages » ; une copie est envoyée par e-mail à `CONTACT_NOTIFY_EMAIL` (sinon à l'e-mail de contact) si le SMTP est configuré.

## Design system et architecture

Le document « Sira Mathlab : design et architecture complète » décrit personas, parcours, maquettes, système de design et architecture. Le thème est codé dans `frontend/src/theme/index.ts` (palettes `brand` et `xp`, police système, focus visible, animations réduites) et appliqué par `components/ui/provider.tsx`.
