import { normalizeToken } from "./stringUtils";
import type { StudentName } from "./types";

/**
 * Ancien préfixe de matricule (« 212-8827 - Morin,Jonathan » ou
 * « 2128827 Morin, Jonathan »). Les données n'en contiennent plus, mais un
 * vieil export reste ainsi lisible.
 */
const LEGACY_MATRICULE_PREFIX: RegExp = /^\d{3}-?\d{4}\s*(?:-\s*)?/;

/**
 * Décompose un libellé « Nom, Prénom » (l'espace après la virgule est
 * facultative : « Morin,Jonathan » est accepté).
 */
export function parseStudentName(raw: string): StudentName {
  const withoutMatricule: string = raw.trim().replace(LEGACY_MATRICULE_PREFIX, "");
  const parts: string[] = withoutMatricule.split(",").map((part) => part.trim());

  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    throw new Error(
      `Le nom d'étudiant « ${raw} » n'est pas au format "Nom, Prénom".`
    );
  }

  return { lastName: parts[0], firstName: parts[1] };
}

/**
 * Clé de comparaison d'un étudiant : insensible à la casse, aux accents, aux
 * traits d'union et aux espaces superflus, pour relier deux fichiers qui
 * n'écrivent pas le nom tout à fait de la même façon.
 */
export function studentNameKey(name: StudentName): string {
  return normalizeToken(`${name.lastName} ${name.firstName}`);
}
