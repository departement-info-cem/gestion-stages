import { ProgramConfig } from './types';

export const PROGRAMS: { [key: string]: ProgramConfig } = {
  'DEC_PROGRAMMATION': {
    code: '420.BA',
    name: 'DEC - Techniques de l\'informatique, Développement d’applications',
    sigleCours: '420-6GE-EM Stage',
    nomDirection: 'Direction des études',
    nbHeuresMinimumStage: 315,
    nbSemaineStage: 10,
    templatePath: '/templates/convention/ConventionDEC.docx',
  },
  'DEC_RESEAU': {
    code: '420.BB',
    name: 'DEC - Techniques de l\'informatique, Administration d’infrastructure TI',
    sigleCours: '420-6GE-EM Stage',
    nomDirection: 'Direction des études',
    nbHeuresMinimumStage: 315,
    nbSemaineStage: 10,
    templatePath: '/templates/convention/ConventionDEC.docx',
  },
  'AEC_DEVWEB': {
    code: 'LEA.DY',
    name: 'AEC - Développement d\'applications Web',
    sigleCours: '420-AGF-EM Stage',
    nomDirection: 'Direction de la formation continue',
    nbHeuresMinimumStage: 225,
    nbSemaineStage: 10,
    templatePath: '/templates/convention/ConventionAEC.docx',
  },
  'AEC_TI': {
    code: 'LEA.A6',
    name: 'AEC - Gestionnaire de réseaux, sécurité et virtualisation',
    sigleCours: '420-S7G-R0 STAGE EN ENTREPRISE',
    nomDirection: 'Direction de la formation continue',
    nbHeuresMinimumStage: 255,
    nbSemaineStage: 10,
    templatePath: '/templates/convention/ConventionAEC.docx',
  },
};

/** Grille d'analyse des risques (CNESST), commune à tous les programmes */
export const EVALUATION_RISQUES_TEMPLATE_PATH: string =
  '/templates/convention/EvaluationRisques.docx';

export const MAIN_FILE_FIELDS = [
  { key: 'etudiant', label: 'Étudiant (Ex: Tremblay, Jonathan)' },
  { key: 'entreprise', label: 'Entreprise' },
  { key: 'adresseEntreprise', label: 'Adresse du siège social de l\'entreprise?' },
  { key: 'nomRepresentant', label: 'Représentant de l\'entreprise' },
  { key: 'titreRepresentant', label: 'Titre/poste du représentant de l\'entreprise' },
  { key: 'courrielEntreprise', label: 'Courriel représentant de l\'entreprise' },
  { key: 'nomSuperviseur', label: 'Personne qui supervisera le stagiaire' },
  { key: 'heuresParSemaine', label: 'Nombre d\'heures travaillées par semaine' },
  { key: 'mandat', label: 'Description du mandat' },
  { key: 'salaireHoraire', label: 'Salaire horaire du stagiaire' },
  { key: 'modaliteTeletravail', label: 'Modalités concernant le télétravail' },
  { key: 'questionDates', label: 'En dehors des dates régulières' },
  { key: 'dateDebut', label: 'Date de début du stage' },
  { key: 'dateFin', label: 'Date de fin du stage' },
];

export const ADDITIONAL_FILE_FIELDS = [
  { key: 'etudiant', label: 'Étudiant (Ex: Tremblay, Jonathan)' },
  { key: 'matricule', label: 'Matricule' },
  { key: 'superviseurAcademique', label: 'Superviseur académique' },
];

// Clauses conditionnelles selon la rémunération (texte de la convention 2026-05-06)
export const CLAUSES = {
  STAGE_REMUNERE: {
    CLAUSE_1_4: "Au cours du stage, l’ÉTUDIANT ou l’ÉTUDIANTE recevra la rémunération suivante pour le travail qu’il réalise : salaire horaire de {SALAIRE_HORAIRE} $.",
    CLAUSE_1_5: "Durant le stage, l’ÉTUDIANT ou l’ÉTUDIANTE demeure un étudiant ou une étudiante du CÉGEP bien qu’il ou elle puisse avoir, durant la durée de son stage, le statut d’employé(e) de l’ORGANISME. Ainsi l’ÉTUDIANT ou l’ÉTUDIANTE continuera à bénéficier des assurances en responsabilité civile du CÉGEP.",
    CLAUSE_1_6: "Puisque le stage est rémunéré, l’ORGANISME devient l’employeur du ou de la stagiaire et doit alors prendre à sa charge les responsabilités qui lui incombent quant à la protection individuelle de l’employé(e) stagiaire en regard de la Commission des normes, de l’équité, de la santé et de la sécurité au travail (CNESST).",
  },
  STAGE_NON_REMUNERE: {
    CLAUSE_1_4: "Pendant la durée du stage, l’ÉTUDIANT ou l’ÉTUDIANTE ne recevra aucune rémunération, mais pourra bénéficier du remboursement des dépenses engendrées par la réalisation du stage et, si un cadeau ou une bourse lui est remis, la valeur de cette reconnaissance ne pourra dépasser 500 $.",
    CLAUSE_1_5: "Durant le stage, l’ÉTUDIANT ou l’ÉTUDIANTE demeure un étudiant ou une étudiante du CÉGEP et ne sera considéré(e) d’aucune façon comme étant un employé ou une employée de l’ORGANISME. Il ou elle doit cependant respecter l'horaire de travail de l’ORGANISME.",
    CLAUSE_1_6: "Pendant la durée du stage et pour les fins des activités qui y sont reliées, l’ÉTUDIANT ou l’ÉTUDIANTE continuera à bénéficier des assurances en responsabilité civile du CÉGEP et de la protection individuelle accordée par la Commission des normes, de l’équité, de la santé et de la sécurité au travail (CNESST).",
  },
};

/**
 * Champ de texte de plusieurs lignes, facultatif, rempli par l'entreprise.
 * Les espaces avant « }} » élargissent le champ.
 */
function textAreaTag(name: string, lines: number, padding: number): string {
  return `{{${name}_es_:signer1:multiline(${lines})${" ".repeat(padding)}}}`;
}

// Balises de texte Adobe Acrobat Sign.
// Adobe Sign les convertit automatiquement en champs à l'envoi de l'accord.
// signer1 = premier destinataire (entreprise), signer2 = deuxième destinataire (étudiant).
// La largeur du champ correspond à la longueur de la balise.
// Elles sont injectées comme valeurs (et non écrites dans le gabarit) parce que
// docx-templates utilise aussi les accolades comme délimiteurs.
export const ADOBE_SIGN_TAGS: Record<string, string> = {
  TAG_SIGNATURE_ENTREPRISE: "{{Sig1_es_:signer1:signature}}",
  TAG_VILLE_ENTREPRISE: "{{*Ville1_es_:signer1}}",
  TAG_DATE_ENTREPRISE: "{{Dte1_es_:signer1:date}}",
  TAG_SIGNATURE_ETUDIANT: "{{Sig2_es_:signer2:signature}}",
  TAG_VILLE_ETUDIANT: "{{*Ville2_es_:signer2}}",
  TAG_DATE_ETUDIANT: "{{Dte2_es_:signer2:date}}",

  // Évaluation des risques, remplie et signée par l'entreprise
  TAG_SIGNATURE_RISQUES: "{{Sig3_es_:signer1:signature}}",
  TAG_TACHES_EXCLUES: textAreaTag("TachesExclues", 3, 65),
  TAG_POLITIQUES_SST: textAreaTag("PolitiquesSST", 14, 100),
};
