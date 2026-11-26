/**
 * Extrait le nom, prénom et matricule depuis le format "123-4567 Nom, Prénom".
 * Tolère aussi "123-4567 - Nom,Prénom" (format du formulaire H27).
 */
export function extractStudentInfo(info: string): {
  nom: string;
  prenom: string;
  matricule: string;
} {
  const match: RegExpMatchArray | null = info.trim().match(/^(\d{3}-?\d{4})\s*-?\s*(.*)$/);
  const matricule: string = (match ? match[1] : info.trim().split(" ")[0]).replace(/-/g, ""); // Enlever les tirets du matricule
  const nomPrenom: string = match ? match[2] : info.trim().split(" ").slice(1).join(" ");
  const [nom = "", prenom = ""] = nomPrenom.split(",").map((s: string) => s.trim());

  return { nom, prenom, matricule };
}

/**
 * Nettoie un nom de fichier pour éviter les caractères invalides
 */
export function sanitizeFileName(fileName: string): string {
  return fileName.replace(/[^a-zA-Z0-9_-]/g, "_");
}
