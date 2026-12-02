import { parseStudentName, studentNameKey } from "@/app/utils/studentNameUtils";
import type { StudentIndex } from "../types";

/**
 * Indexe la liste des étudiants par nom. Le formulaire des entreprises ne
 * contient plus le matricule : le nom « Nom, Prénom » est la seule clé
 * commune aux deux fichiers.
 */
export function buildStudentIndex(
  rows: Record<string, unknown>[],
  nameColumn: string
): StudentIndex {
  const index: StudentIndex = {
    rows: new Map(),
    duplicates: new Set(),
    warnings: [],
  };

  for (const row of rows) {
    const rawName: string = String(row[nameColumn] ?? "").trim();
    if (!rawName) continue;

    let key: string;
    try {
      key = studentNameKey(parseStudentName(rawName));
    } catch (error) {
      const message: string = error instanceof Error ? error.message : String(error);
      index.warnings.push(`Liste des étudiants : ${message}`);
      continue;
    }

    if (!index.rows.has(key)) {
      index.rows.set(key, row);
      continue;
    }

    // Deux homonymes : on ne peut pas savoir à qui revient le matricule
    if (!index.duplicates.has(key)) {
      index.duplicates.add(key);
      index.warnings.push(
        `Liste des étudiants : « ${rawName} » apparaît plusieurs fois, sa convention n'est pas générée.`
      );
    }
  }

  return index;
}
