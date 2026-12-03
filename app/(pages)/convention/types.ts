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

export interface UseSignatureResult {
  signature: SignatureData;
  handleSignatureUpload: (file: File, signataireName: string) => Promise<void>;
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
