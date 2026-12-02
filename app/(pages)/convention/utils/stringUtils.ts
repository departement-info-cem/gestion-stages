/**
 * Nettoie un nom de fichier pour éviter les caractères invalides
 */
export function sanitizeFileName(fileName: string): string {
  return fileName.replace(/[^a-zA-Z0-9_-]/g, "_");
}

const MONTANT_FORMAT: Intl.NumberFormat = new Intl.NumberFormat("fr-CA", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formate un montant à la française, sans symbole (ex. 22.5 → "22,50")
 */
export function formatMontant(montant: number): string {
  return MONTANT_FORMAT.format(montant);
}
