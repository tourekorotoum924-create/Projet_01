"""Import d'élèves par CSV : lecture et contrôle des lignes (fonctions pures)."""

from app.schemas.auth import validate_password_strength
from app.services.school_import import base_username, credentials_csv, parse_csv, temporary_password


def test_excel_semicolon_file_with_accents_and_bom():
    text = "\ufeffPrénom;Nom;Téléphone;Classe\nAïssata;Traoré;76 11 22 33;Tle C1\n\nMoussa;Diarra;66112233;Tle C1\n"
    rows, problems = parse_csv(text)
    assert problems == []
    assert [(r["first_name"], r["phone"], r["classroom"], r["errors"]) for r in rows] == [
        ("Aïssata", "+22376112233", "Tle C1", []),
        ("Moussa", "+22366112233", "Tle C1", []),
    ]
    assert rows[1]["line"] == 4  # numéro de ligne du fichier (ligne vide comptée)


def test_comma_file_with_email_only():
    rows, problems = parse_csv("first name,last name,e-mail\nAwa,Keita,Awa.Keita@Ecole.ml\n")
    assert problems == [] and rows[0]["email"] == "awa.keita@ecole.ml" and rows[0]["phone"] is None


def test_row_errors_and_duplicates():
    text = (
        "prenom;nom;telephone;email;telephone du parent\n"
        "Awa;;76112233;;\n"  # nom manquant
        "Issa;Coulibaly;20112233;;\n"  # fixe : pas de SMS
        "Fanta;Sylla;;;\n"  # sans contact : accepté (connexion par identifiant)
        "Oumar;Sow;;pas-un-mail;\n"
        "Bintou;Dembele;76 11 22 33;;\n"  # même numéro d'élève que la ligne 2
        "Sali;Dembele;;;123\n"
    )
    rows, _ = parse_csv(text)
    errors = [r["errors"] for r in rows]
    assert "prénom et nom obligatoires" in errors[0]
    assert errors[1][0].startswith("téléphone invalide")
    assert errors[2] == []
    assert errors[3][0].startswith("e-mail invalide")
    assert errors[4] == ["déjà présent ligne 2"]
    assert errors[5][0].startswith("téléphone du parent invalide")


def test_siblings_share_the_parent_phone():
    text = "Prénom;Nom;Classe;Téléphone du parent\nAwa;Keita;6e A;76 11 22 33\nIssa;Keita;4e B;76112233\n"
    rows, problems = parse_csv(text)
    assert problems == [] and all(r["errors"] == [] for r in rows)
    assert {r["parent_phone"] for r in rows} == {"+22376112233"} and rows[0]["phone"] is None


def test_missing_columns():
    assert parse_csv("nom;telephone\nTraoré;76112233")[1][0].startswith(
        "Colonne obligatoire absente : prénom"
    )
    assert (
        parse_csv("prenom;nom;classe\nAwa;Keita;6e A")[1] == []
    )  # téléphone et e-mail facultatifs
    assert parse_csv("") == ([], ["Le fichier est vide."])


def test_usernames_and_passwords():
    assert base_username("Aïssata", "Traoré") == "aissata.traore"
    assert base_username("Jean-Marc", "N'Diaye") == "jean.marc.n.diaye"
    for _ in range(50):
        password = temporary_password()
        assert validate_password_strength(password) == password


def test_credentials_sheet_opens_in_excel():
    sheet = credentials_csv(
        [
            {
                "first_name": "Awa",
                "last_name": "Keita",
                "classroom": "Tle C1",
                "login": "awa.keita",
                "password": "Kalo-Mesu-47",
            }
        ]
    )
    assert sheet.startswith(
        "\ufeffPrénom;Nom;Classe;Identifiant de connexion;Mot de passe provisoire;À savoir"
    )
    assert "Awa;Keita;Tle C1;awa.keita;Kalo-Mesu-47;Choisis ton propre mot de passe" in sheet
    kept = credentials_csv(
        [{"first_name": "A", "last_name": "B", "login": "x", "password": "(mot de passe actuel)"}]
    )
    assert kept.splitlines()[1].endswith(";")  # compte existant : pas de consigne
