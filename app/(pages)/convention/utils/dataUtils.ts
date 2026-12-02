import * as XLSX from "xlsx";
import type { ConventionData, ConventionDataResult } from "../types";
import type { StudentName } from "@/app/utils/types";
import { parseStudentName, studentNameKey } from "@/app/utils/studentNameUtils";
import { buildStudentIndex } from "./studentIndex";
import { excelDateToJSDate } from "./dateUtils";

/**
 * Convertit une date lue dans Excel (nombre de série ou texte) en AAAA-MM-JJ
 */
function toIsoDate(raw: unknown): string {
  if (typeof raw === "number") {
    return excelDateToJSDate(raw).toISOString().slice(0, 10);
  }
  return typeof raw === "string" ? raw : "";
}

/**
 * Matricule tel qu'imprimé dans la convention, sans tirets
 */
function cleanMatricule(raw: unknown): string {
  return String(raw ?? "").trim().replace(/-/g, "");
}

function formatStudentName(name: StudentName): string {
  return `${name.lastName}, ${name.firstName}`;
}

/**
 * Génère les données de convention à partir des fichiers Excel
 */
export function generateConventionData(
  mainWorksheet: XLSX.WorkSheet,
  mainColumnMapping: { [key: string]: string },
  additionalWorksheet: XLSX.WorkSheet | null,
  additionalColumnMapping: { [key: string]: string }
): ConventionDataResult {
  const mainData = XLSX.utils.sheet_to_json(mainWorksheet) as Record<string, unknown>[];
  const additionalData = additionalWorksheet
    ? (XLSX.utils.sheet_to_json(additionalWorksheet) as Record<string, unknown>[])
    : [];

  const studentIndex = buildStudentIndex(additionalData, additionalColumnMapping.etudiant);
  const warnings: string[] = [...studentIndex.warnings];
  const unmatchedStudents: string[] = [];
  const conventions: ConventionData[] = [];

  for (const row of mainData) {
    // Ignorer les lignes vides - vérifier si toutes les valeurs mappées sont vides
    const allValuesEmpty = Object.keys(mainColumnMapping).every((key) => {
      const value = row[mainColumnMapping[key]];
      return value === undefined || value === null || value === "";
    });

    if (allValuesEmpty) {
      continue; // Passer à la ligne suivante
    }

    const rawStudentName: string = String(row[mainColumnMapping.etudiant] ?? "").trim();
    if (!rawStudentName) {
      continue;
    }

    let studentName: StudentName;
    try {
      studentName = parseStudentName(rawStudentName);
    } catch (error) {
      warnings.push(error instanceof Error ? error.message : String(error));
      continue;
    }

    const studentKey: string = studentNameKey(studentName);

    // Homonymes déjà signalés lors de l'indexation
    if (studentIndex.duplicates.has(studentKey)) {
      continue;
    }

    const additionalRow = studentIndex.rows.get(studentKey);

    // Ignorer les étudiants qui n'ont pas de match dans le fichier additionnel
    if (!additionalRow) {
      unmatchedStudents.push(formatStudentName(studentName));
      continue;
    }

    const convention: ConventionData = {
      nom: studentName.lastName,
      prenom: studentName.firstName,
      matricule: cleanMatricule(additionalRow[additionalColumnMapping.matricule]),
      entreprise: String(row[mainColumnMapping.entreprise] || ""),
      adresseEntreprise: String(row[mainColumnMapping.adresseEntreprise] || ""),
      nomRepresentant: String(row[mainColumnMapping.nomRepresentant] || ""),
      titreRepresentant: String(row[mainColumnMapping.titreRepresentant] || ""),
      courrielEntreprise: String(row[mainColumnMapping.courrielEntreprise] || ""),
      nomSuperviseur: String(row[mainColumnMapping.nomSuperviseur] || ""),
      heuresParSemaine: Number(row[mainColumnMapping.heuresParSemaine] || 0),
      mandat: String(row[mainColumnMapping.mandat] || ""),
      salaireHoraire: Number(row[mainColumnMapping.salaireHoraire] || 0),
      modaliteTeletravail: String(row[mainColumnMapping.modaliteTeletravail] || ""),
      dateDebut: toIsoDate(row[mainColumnMapping.dateDebut]),
      dateFin: toIsoDate(row[mainColumnMapping.dateFin]),
    };

    // Ajouter les données du fichier additionnel
    if (additionalColumnMapping.superviseurAcademique) {
      convention.superviseurAcademique = String(
        additionalRow[additionalColumnMapping.superviseurAcademique] || ""
      );
    }

    if (additionalColumnMapping.profil) {
      convention.profil = String(
        additionalRow[additionalColumnMapping.profil] || ""
      );
    }

    // Ignorer les étudiants qui n'ont pas de superviseur académique assigné
    if (!convention.superviseurAcademique || convention.superviseurAcademique.trim() === "") {
      continue;
    }

    if (!convention.matricule) {
      warnings.push(
        `Matricule absent de la liste des étudiants pour ${formatStudentName(studentName)} : il manquera dans sa convention.`
      );
    }

    conventions.push(convention);
  }

  // Le formulaire peut contenir des étudiants d'autres programmes : on les
  // ignore, mais on les nomme pour repérer un nom mal orthographié
  if (unmatchedStudents.length > 0) {
    warnings.push(
      `${unmatchedStudents.length} étudiant(s) introuvable(s) dans la liste des étudiants, ignoré(s) : ${unmatchedStudents.join(" ; ")}`
    );
  }

  return { conventions, warnings };
}
