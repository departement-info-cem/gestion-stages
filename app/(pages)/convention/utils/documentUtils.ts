import { createReport } from "docx-templates";
import type {
  ConventionData,
  DefaultDates,
  DocumentSignatures,
  ProgramConfig,
} from "../types";
import { parseDate, formatDateFrench, calculateWorkingDays } from "./dateUtils";
import { ADOBE_SIGN_TAGS, CLAUSES } from "../constants";
import { addAdobeSignCheckboxes } from "./adobeSignCheckboxes";
import { createWordImage } from "./wordImage";
import { formatMontant } from "./stringUtils";

/**
 * Génère un document Word (convention ou évaluation des risques) à partir de
 * son gabarit. Tous les gabarits reçoivent les mêmes données.
 */
export async function generateStudentDocument(
  convention: ConventionData,
  programConfig: ProgramConfig,
  templateBuffer: ArrayBuffer,
  signatures: DocumentSignatures,
  defaultDates?: DefaultDates
): Promise<Blob> {
  // Parser les dates
  let dateDebut = parseDate(convention.dateDebut);
  let dateFin = parseDate(convention.dateFin);

  // Utiliser les dates par défaut si les dates de la convention sont vides
  if (!dateDebut && defaultDates?.startDate) {
    const [y, m, d] = defaultDates.startDate.split('-').map(Number);
    dateDebut = new Date(y, m - 1, d);
  }
  if (!dateFin && defaultDates?.endDate) {
    const [y, m, d] = defaultDates.endDate.split('-').map(Number);
    dateFin = new Date(y, m - 1, d);
  }

  // Calculer les jours ouvrables
  const joursOuvrables =
    dateDebut && dateFin ? calculateWorkingDays(dateDebut, dateFin) : 0;

  // Déterminer si le stage est rémunéré
  const isRemunere = convention.salaireHoraire > 0;

  // Sélectionner les clauses appropriées
  const clauses = isRemunere
    ? CLAUSES.STAGE_REMUNERE
    : CLAUSES.STAGE_NON_REMUNERE;

  // Déterminer le nom du programme
  let nomProgramme = programConfig.name;
  if (convention.profil && programConfig.profiles) {
    nomProgramme =
      programConfig.profiles[convention.profil] || programConfig.name;
  }

  // Préparer les données pour le template
  const templateData = {
    // Programme
    NOMPROGRAMME: nomProgramme,
    SIGLECOURS: programConfig.sigleCours,
    NOMDIRECTION: programConfig.nomDirection,
    nomDirection: programConfig.nomDirection,

    // Étudiant
    ETUDIANTNOM: `${convention.prenom} ${convention.nom}`,
    MATRICULE: convention.matricule,

    // Entreprise
    NOMENTREPRISE: convention.entreprise,
    adresseEntreprise: convention.adresseEntreprise,
    nomRepresentant: convention.nomRepresentant,
    titreRepresentant: convention.titreRepresentant,
    emailEntreprise: convention.courrielEntreprise,

    // Superviseur
    nomSuperviseur: convention.nomSuperviseur,
    nomProfSuperviseur: convention.superviseurAcademique || "",

    // Stage
    nombreHeuresStage: programConfig.nbHeuresMinimumStage,
    // Dates hors normes (ex. stage prolongé) : nombre de semaines calculé à partir des dates
    nombreSemaineStage: joursOuvrables > 0
      ? Math.round(joursOuvrables / 5)
      : programConfig.nbSemaineStage,
    nombreHeuresSemaine: convention.heuresParSemaine,
    nombreJoursOuvrables: joursOuvrables,
    MANDAT: convention.mandat,
    modaliteTeletravail: convention.modaliteTeletravail,
    salaireHoraire: convention.salaireHoraire || 0,

    // Dates
    DATE_STAGE_DEBUT: dateDebut ? formatDateFrench(dateDebut) : "",
    DATE_STAGE_FIN: dateFin ? formatDateFrench(dateFin) : "",
    DATE_DU_JOUR: formatDateFrench(new Date()),

    // Clauses conditionnelles
    CLAUSE_1_4: clauses.CLAUSE_1_4.replace(
      "{SALAIRE_HORAIRE}",
      formatMontant(convention.salaireHoraire)
    ),
    CLAUSE_1_5: clauses.CLAUSE_1_5,
    CLAUSE_1_6: clauses.CLAUSE_1_6,

    // Cases cochées d'avance
    CASE_REMUNERE: isRemunere ? "☒" : "☐",
    CASE_NON_REMUNERE: isRemunere ? "☐" : "☒",

    // Signatures du cégep
    SIGNATURE_DIRECTEUR: createWordImage(signatures.directeur),
    NOM_DIRECTEUR: signatures.directeur.name,
    SIGNATURE_COORDONNATEUR: createWordImage(signatures.coordonnateur),
    NOM_COORDONNATEUR: signatures.coordonnateur.name,

    // Balises Adobe Acrobat Sign (champs remplis par l'entreprise et l'étudiant)
    ...ADOBE_SIGN_TAGS,
  };

  // Générer le document avec docx-templates
  const report = await createReport({
    template: new Uint8Array(templateBuffer),
    data: templateData,
    cmdDelimiter: ["{", "}"],
    processLineBreaks: true,
    processLineBreaksAsNewText: true,
  });

  return addAdobeSignCheckboxes(report);
}
