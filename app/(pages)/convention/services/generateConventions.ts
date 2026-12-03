import JSZip from "jszip";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import type {
  DefaultDates,
  DocumentSignatures,
  ProgramConfig,
  SignatureData,
  SignatureImage,
  StudentDocument,
} from "../types";
import { EVALUATION_RISQUES_TEMPLATE_PATH } from "../constants";
import { generateConventionData, generateStudentDocument, sanitizeFileName, validateColumnMapping } from "../utils";
import type { ColumnMapperField } from "@/app/components/column-mapper/ColumnMapper";
import { resolveAssetPath } from "@/app/utils/pathUtils";

export interface GenerateConventionsParams {
  programConfig: ProgramConfig;
  mainWorksheet: XLSX.WorkSheet;
  mainColumnMapping: { [key: string]: string };
  additionalWorksheet: XLSX.WorkSheet | null;
  additionalColumnMapping: { [key: string]: string };
  signatureDirecteur: SignatureData;
  signatureCoordonnateur: SignatureData;
  defaultDates: DefaultDates;
  mainFields: readonly ColumnMapperField[];
  additionalFields: readonly ColumnMapperField[];
  selectedProgram: string;
  onProgress: (type: 'success' | 'error' | 'warning', message: string) => void;
}

async function loadTemplate(path: string): Promise<ArrayBuffer> {
  const response: Response = await fetch(resolveAssetPath(path));
  if (!response.ok) {
    throw new Error(`Erreur lors du chargement du gabarit ${path}`);
  }
  return response.arrayBuffer();
}

/** Vérifie qu'une signature est complète et charge son image */
async function loadSignature(
  signature: SignatureData,
  role: string
): Promise<SignatureImage> {
  if (!signature.image) {
    throw new Error(`Veuillez téléverser la signature : ${role}`);
  }
  if (!signature.signataireName) {
    throw new Error(`Veuillez entrer le nom du signataire : ${role}`);
  }
  return {
    image: await signature.image.arrayBuffer(),
    name: signature.signataireName,
    mimeType: signature.image.type,
  };
}

export async function generateConventions(
  params: GenerateConventionsParams
): Promise<void> {
  const {
    programConfig,
    mainWorksheet,
    mainColumnMapping,
    additionalWorksheet,
    additionalColumnMapping,
    signatureDirecteur,
    signatureCoordonnateur,
    defaultDates,
    mainFields,
    additionalFields,
    selectedProgram,
    onProgress,
  } = params;

  // Validation
  const mainValidation = validateColumnMapping(mainColumnMapping, mainFields);
  if (!mainValidation.isValid) {
    throw new Error(
      `Colonnes manquantes: ${mainValidation.missingFields.join(", ")}`
    );
  }

  // La liste des étudiants fournit le matricule et le superviseur académique,
  // retrouvés par le nom de l'étudiant
  if (!additionalWorksheet) {
    throw new Error(
      "Veuillez sélectionner le fichier de la liste des étudiants et un onglet"
    );
  }

  const additionalValidation = validateColumnMapping(
    additionalColumnMapping,
    additionalFields
  );
  if (!additionalValidation.isValid) {
    throw new Error(
      `Colonnes manquantes (liste des étudiants): ${additionalValidation.missingFields.join(", ")}`
    );
  }

  const signatures: DocumentSignatures = {
    directeur: await loadSignature(signatureDirecteur, "directeur adjoint"),
    coordonnateur: await loadSignature(signatureCoordonnateur, "coordination de stage"),
  };

  // Le nom de fichier commence par celui de l'étudiant : ses documents se
  // suivent donc dans l'ordre alphabétique
  const documents: StudentDocument[] = [
    { suffix: "CNESST", template: await loadTemplate(EVALUATION_RISQUES_TEMPLATE_PATH) },
    { suffix: "Convention", template: await loadTemplate(programConfig.templatePath) },
  ];

  // Générer les données
  const { conventions, warnings } = generateConventionData(
    mainWorksheet,
    mainColumnMapping,
    additionalWorksheet,
    additionalColumnMapping
  );

  warnings.forEach((warning) => onProgress("warning", warning));
  onProgress("success", `${conventions.length} étudiant(s), ${documents.length} documents chacun`);

  // Créer un ZIP
  const zip = new JSZip();

  // Générer les documents de chaque étudiant
  for (let i = 0; i < conventions.length; i++) {
    const convention = conventions[i];

    try {
      const studentFileName: string = `${sanitizeFileName(
        convention.nom
      )}_${sanitizeFileName(convention.prenom)}`;

      for (const { suffix, template } of documents) {
        const docBlob: Blob = await generateStudentDocument(
          convention,
          programConfig,
          template,
          signatures,
          defaultDates
        );
        zip.file(`${studentFileName}_${suffix}.docx`, docBlob);
      }

      onProgress(
        "success",
        `Documents générés: ${convention.nom}, ${convention.prenom}`
      );
    } catch (error) {
      onProgress(
        "error",
        `Erreur pour ${convention.nom}, ${convention.prenom}: ${error}`
      );
      console.error(error);
    }
  }

  // Télécharger le ZIP
  const zipBlob = await zip.generateAsync({ type: "blob" });
  saveAs(
    zipBlob,
    `Conventions_${selectedProgram}_${new Date().toISOString().split("T")[0]}.zip`
  );

  onProgress("success", "Génération terminée!");
}
