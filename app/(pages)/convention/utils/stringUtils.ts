/**
 * Nettoie un nom de fichier pour éviter les caractères invalides
 */
export function sanitizeFileName(fileName: string): string {
  return fileName.replace(/[^a-zA-Z0-9_-]/g, "_");
}
