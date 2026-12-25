"""Import d'élèves par fichier CSV : lecture et contrôle des lignes (fonctions pures, testables seules).

Colonnes reconnues (l'ordre et les accents n'ont pas d'importance) : prénom, nom (obligatoires), classe,
téléphone de l'élève, e-mail, téléphone du parent (facultatifs).
Chaque élève importé se connecte avec son IDENTIFIANT (ex. « aissata.traore ») : aucun téléphone n'est exigé.
Le téléphone du parent sert au bilan du dimanche (le parent doit accepter) ; des frères et sœurs peuvent le partager.
Séparateur détecté automatiquement (« ; » d'Excel en français, « , » ou tabulation).
"""

import csv
import io
import re
import secrets
import unicodedata

from app.core.phone import normaliser_telephone

MAX_ROWS = 500

HEADER_ALIASES = {
    "first_name": {"prenom", "prenoms", "first name", "firstname"},
    "last_name": {"nom", "nom de famille", "last name", "lastname", "surname"},
    "phone": {
        "telephone",
        "tel",
        "phone",
        "portable",
        "mobile",
        "numero",
        "numero de telephone",
        "telephone de l'eleve",
        "telephone eleve",
    },
    "parent_phone": {
        "telephone du parent",
        "telephone parent",
        "telephone des parents",
        "tel parent",
        "tel du parent",
        "parent",
        "contact parent",
        "numero du parent",
    },
    "email": {"email", "e-mail", "mail", "courriel", "adresse e-mail", "adresse email"},
    "classroom": {"classe", "class", "groupe", "section"},
}
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$")


def _plain(text: str) -> str:
    text = unicodedata.normalize("NFD", text or "")
    return "".join(c for c in text if not unicodedata.combining(c)).strip().lower()


def _field(header: str) -> str | None:
    key = re.sub(r"[_\s]+", " ", _plain(header)).strip()
    return next((field for field, names in HEADER_ALIASES.items() if key in names), None)


def parse_csv(text: str) -> tuple[list[dict], list[str]]:
    """Renvoie (lignes, erreurs générales). Chaque ligne : {line, first_name, last_name, phone, email, classroom,
    errors: [...]}. Les doublons (même téléphone ou e-mail dans le fichier) sont signalés."""
    text = (text or "").lstrip("\ufeff")  # BOM ajouté par Excel
    if not text.strip():
        return [], ["Le fichier est vide."]
    try:
        dialect = csv.Sniffer().sniff(text.splitlines()[0], delimiters=";,\t")
        delimiter = dialect.delimiter
    except csv.Error:
        delimiter = ";"
    reader = csv.reader(io.StringIO(text), delimiter=delimiter)
    try:
        header = next(reader)
    except StopIteration:
        return [], ["Le fichier est vide."]
    columns = [_field(h) for h in header]
    missing = [
        label
        for field, label in (("first_name", "prénom"), ("last_name", "nom"))
        if field not in columns
    ]
    if missing:
        return [], [
            f"Colonne obligatoire absente : {', '.join(missing)} (en-têtes lus : {', '.join(header)})"
        ]

    rows: list[dict] = []
    seen: dict[str, int] = {}
    for number, values in enumerate(reader, start=2):
        if not any(v.strip() for v in values):
            continue  # ligne vide
        if len(rows) >= MAX_ROWS:
            return rows, [f"Plus de {MAX_ROWS} élèves : découpez le fichier."]
        raw = {
            columns[i]: v.strip() for i, v in enumerate(values) if i < len(columns) and columns[i]
        }
        row = {
            "line": number,
            "first_name": raw.get("first_name", ""),
            "last_name": raw.get("last_name", ""),
            "phone": None,
            "email": None,
            "classroom": raw.get("classroom", "")[:100],
            "parent_phone": None,
            "errors": [],
        }
        if not row["first_name"] or not row["last_name"]:
            row["errors"].append("prénom et nom obligatoires")
        if raw.get("phone"):
            try:
                row["phone"] = normaliser_telephone(raw["phone"])
            except ValueError:
                row["errors"].append(f"téléphone invalide ({raw['phone']})")
        if raw.get("email"):
            email = raw["email"].lower()
            if EMAIL_RE.match(email):
                row["email"] = email
            else:
                row["errors"].append(f"e-mail invalide ({raw['email']})")
        if raw.get("parent_phone"):
            try:
                row["parent_phone"] = normaliser_telephone(raw["parent_phone"])
            except ValueError:
                row["errors"].append(f"téléphone du parent invalide ({raw['parent_phone']})")
        # Le téléphone de l'élève et son e-mail sont personnels ; celui du parent peut se répéter (fratrie)
        for key in (row["phone"], row["email"]):
            if key and key in seen:
                row["errors"].append(f"déjà présent ligne {seen[key]}")
            elif key:
                seen[key] = number
        rows.append(row)
    if not rows:
        return [], ["Aucun élève dans le fichier."]
    return rows, []


def base_username(first_name: str, last_name: str) -> str:
    """« Aïssata », « Traoré » -> « aissata.traore » (3 à 40 caractères)."""
    slug = re.sub(r"[^a-z0-9]+", ".", f"{_plain(first_name)}.{_plain(last_name)}").strip(".")
    return (slug or "eleve")[:40].ljust(3, "0")


SYLLABLES = [
    "ba",
    "da",
    "fa",
    "ka",
    "la",
    "ma",
    "na",
    "sa",
    "ta",
    "bo",
    "do",
    "ko",
    "lo",
    "mo",
    "no",
    "so",
    "be",
    "de",
    "fe",
    "ke",
    "le",
    "me",
    "ne",
    "se",
    "te",
    "bi",
    "di",
    "ki",
    "li",
    "mi",
    "ni",
    "si",
]


def temporary_password() -> str:
    """Mot de passe provisoire facile à recopier, conforme aux règles : « Kalo-Mesu-47 »."""

    def word() -> str:
        return "".join(secrets.choice(SYLLABLES) for _ in range(2)).capitalize()

    return f"{word()}-{word()}-{secrets.randbelow(90) + 10}"


def credentials_csv(rows: list[dict]) -> str:
    """Fiche à imprimer et distribuer : identifiant et mot de passe provisoire de chaque élève créé."""
    out = io.StringIO()
    writer = csv.writer(out, delimiter=";")
    writer.writerow(
        [
            "Prénom",
            "Nom",
            "Classe",
            "Identifiant de connexion",
            "Mot de passe provisoire",
            "À savoir",
        ]
    )
    for r in rows:
        temporary = bool(r.get("password")) and not r["password"].startswith("(")
        note = (
            "Choisis ton propre mot de passe à la première connexion (provisoire valable 30 jours)"
        )
        writer.writerow(
            [
                r["first_name"],
                r["last_name"],
                r.get("classroom", ""),
                r["login"],
                r.get("password", ""),
                note if temporary else "",
            ]
        )
    return "\ufeff" + out.getvalue()  # BOM : accents corrects à l'ouverture dans Excel
