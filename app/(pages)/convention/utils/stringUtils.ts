import { removeAccents } from "@/app/utils/stringUtils";

/**
 * Nettoie un nom de fichier : accents et apostrophes retirés, espaces
 * remplacés par « _ » (« D'Amours Côté » → « DAmours_Cote »)
 */
export function sanitizeFileName(fileName: string): string {
  return removeAccents(fileName.trim())
    .replace(/\s+/g, "_")
    .replace(/[^a-zA-Z0-9_-]/g, "");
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
