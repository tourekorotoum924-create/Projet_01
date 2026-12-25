/**
 * Lecture d'un fichier CSV choisi par l'utilisateur. Excel en français enregistre souvent en « Windows-1252 » :
 * lu comme UTF-8, « é » deviendrait « � ». On relit alors le fichier dans cet encodage.
 */
export const decodeCsv = (bytes: ArrayBuffer): string => {
  const utf8 = new TextDecoder("utf-8").decode(bytes)
  return utf8.includes("\uFFFD") ? new TextDecoder("windows-1252").decode(bytes) : utf8
}

/** Propose le téléchargement d'un texte (fiche des identifiants) sous forme de fichier. */
export const downloadText = (text: string, filename: string) => {
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

/** Modèle à remplir, proposé au téléchargement. */
export const TEMPLATE_CSV =
  "\uFEFFPrénom;Nom;Classe;Téléphone de l'élève;E-mail;Téléphone du parent\n" +
  "Aïssata;Traoré;Terminale C1;;;76 11 22 33\n" +
  "Moussa;Traoré;Seconde S;;;76 11 22 33\n" +
  "Fanta;Sylla;Terminale C1;66 11 22 33;fanta.sylla@exemple.ml;65 44 33 22\n"

/** Date de fin de licence : enregistrée au dernier instant du jour en UTC (heure du Mali), affichée telle quelle
 *  (sans conversion vers le fuseau du navigateur, qui ferait apparaître le lendemain en Europe). */
export const formatLicenceDate = (iso: string): string =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso))
