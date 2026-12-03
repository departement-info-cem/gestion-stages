export interface ProgramConfig {
  code: string;
  name: string;
  sigleCours: string;
  nomDirection: string;
  nbHeuresMinimumStage: number;
  nbSemaineStage: number;
  templatePath: string;
  profiles?: { [key: string]: string };
}

export interface ColumnMapping {
  [key: string]: string;
}

export interface ColumnSamples {
  [columnName: string]: (string | number)[];
}

export interface ColumnSample {
  header: string;
  values: (string | number)[];
}

export interface SignatureData {
  image: File | null;
  imageUrl: string;
  signataireName: string;
}

/** Signature prête à insérer dans un document Word */
export interface SignatureImage {
  image: ArrayBuffer;
  name: string;
  mimeType: string;
}

/** Image au format attendu par docx-templates (dimensions en cm) */
export interface WordImage {
  width: number;
  height: number;
  data: Uint8Array;
  extension: string;
}

/** Signatures du cégep imprimées dans les documents */
export interface DocumentSignatures {
  directeur: SignatureImage;
  coordonnateur: SignatureImage;
}

/** Période de stage utilisée quand le fichier Excel ne donne pas de dates */
export interface DefaultDates {
  startDate: string;
  endDate: string;
}

/** Document Word produit pour chaque étudiant */
export interface StudentDocument {
  /** Fin du nom de fichier, après le nom de l'étudiant */
  suffix: string;
  template: ArrayBuffer;
}

export type SignatureUploadHandler = (
  file: File,
  signataireName: string
) => Promise<void>;

export interface UseSignatureResult {
  signature: SignatureData;
  handleSignatureUpload: SignatureUploadHandler;
}

export interface ConventionData {
  // Données étudiant : le nom vient du champ "Pour quel étudiant..." et le
  // matricule de la liste des étudiants, retrouvée par ce nom
  nom: string;
  prenom: string;
  matricule: string;
  
  // Données entreprise
  entreprise: string;
  adresseEntreprise: string;
  nomRepresentant: string;
  titreRepresentant: string;
  courrielEntreprise: string;
  
  // Données superviseur entreprise
  nomSuperviseur: string;
  
  // Données stage
  dateDebut: string;
  dateFin: string;
  heuresParSemaine: number;
  mandat: string;
  salaireHoraire: number;
  modaliteTeletravail: string;
  
  // Données du fichier additionnel
  superviseurAcademique?: string;
  profil?: string;
}

/** Lignes de la liste des étudiants, retrouvables par le nom de l'étudiant */
export interface StudentIndex {
  /** Lignes indexées par clé de nom (voir `studentNameKey`) */
  rows: Map<string, Record<string, unknown>>;
  /** Noms présents plus d'une fois : impossible de savoir quelle ligne choisir */
  duplicates: Set<string>;
  /** Problèmes relevés en lisant la liste */
  warnings: string[];
}

/** Conventions prêtes à générer et problèmes relevés en les préparant */
export interface ConventionDataResult {
  conventions: ConventionData[];
  warnings: string[];
}

export interface StatusMessage {
  id: number;
  type: 'success' | 'error' | 'warning';
  message: string;
  timestamp: Date;
}
