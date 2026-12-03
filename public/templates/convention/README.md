# Templates de conventions de stage

Ce dossier contient les templates Word (.docx) utilisés pour générer les conventions de stage.

## Structure requise

Les templates doivent contenir les placeholders suivants au format `{PLACEHOLDER}`:

### Informations du programme
- `{NOMPROGRAMME}` - Nom complet du programme
- `{SIGLECOURS}` - Sigle du cours de stage
- `{NOMDIRECTION}` - Nom de la direction (études ou formation continue)

### Informations de l'étudiant
- `{ETUDIANTNOM}` - Nom complet de l'étudiant (prénom + nom)
- `{MATRICULE}` - Matricule de l'étudiant

### Informations de l'entreprise
- `{NOMENTREPRISE}` - Nom de l'entreprise
- `{adresseEntreprise}` - Adresse complète de l'entreprise
- `{villeEntreprise}` - Ville de l'entreprise
- `{codePostalEntreprise}` - Code postal de l'entreprise
- `{telephoneEntreprise}` - Téléphone de l'entreprise
- `{courrielEntreprise}` - Courriel de l'entreprise

### Informations du superviseur
- `{nomSuperviseur}` - Nom complet du superviseur en entreprise
- `{fonctionSuperviseur}` - Fonction/titre du superviseur
- `{nomProfSuperviseur}` - Nom du superviseur académique

### Informations du stage
- `{nombreHeuresStage}` - Nombre minimum d'heures du stage
- `{nombreSemaineStage}` - Nombre de semaines du stage
- `{nombreHeuresSemaine}` - Nombre d'heures par semaine
- `{nombreJoursOuvrables}` - Nombre de jours ouvrables calculés

### Dates
- `{DATE_STAGE_DEBUT}` - Date de début du stage (format français)
- `{DATE_STAGE_FIN}` - Date de fin du stage (format français)
- `{DATE_DU_JOUR}` - Date du jour (format français)

### Clauses conditionnelles
- `{CLAUSE_1_4}` - Clause 1.4 (varie selon rémunération)
- `{CLAUSE_1_5}` - Clause 1.5 (varie selon rémunération)
- `{CLAUSE_1_6}` - Clause 1.6 (varie selon rémunération)

### Signatures
- `{SIGNATURE_DIRECTEUR}` - Image de la signature du directeur adjoint
- `{NOM_DIRECTEUR}` - Nom du directeur adjoint
- `{SIGNATURE_COORDONNATEUR}` - Image de la signature de la coordination de stage
- `{NOM_COORDONNATEUR}` - Nom du signataire de la coordination de stage

### Balises Adobe Acrobat Sign
Ces placeholders sont remplacés par des balises de texte Adobe Sign (`{{…_es_:signerN:…}}`). À l'envoi de l'accord, Adobe Sign les transforme automatiquement en champs : aucun champ à placer à la main.
L'ordre des destinataires dans Adobe Sign doit être : 1. entreprise, 2. étudiant.
- `{TAG_SIGNATURE_ENTREPRISE}`, `{TAG_VILLE_ENTREPRISE}`, `{TAG_DATE_ENTREPRISE}` - Signataire 1 (entreprise)
- `{TAG_SIGNATURE_ETUDIANT}`, `{TAG_VILLE_ETUDIANT}`, `{TAG_DATE_ETUDIANT}` - Signataire 2 (étudiant)
- `{TAG_SIGNATURE_RISQUES}`, `{TAG_TACHES_EXCLUES}`, `{TAG_POLITIQUES_SST}` - Évaluation des risques (entreprise)

Les valeurs sont définies dans `app/(pages)/convention/constants.ts` (`ADOBE_SIGN_TAGS`). Elles ne peuvent pas être écrites directement dans le gabarit, car docx-templates utilise aussi les accolades.

## Types de templates

### ConventionDEC.docx
Template pour les programmes DEC (Techniques de l'informatique, Cybersécurité)

### ConventionAEC.docx
Template pour les programmes AEC (Développement Web, TI, Programmation)

### EvaluationRisques.docx
Grille d'analyse et de suivi de la santé et la sécurité (CNESST), commune à tous les programmes. Elle est envoyée avec la convention.

- **Cases à cocher Word** : converties automatiquement en cases Adobe Sign, que l'entreprise coche en ligne. Pour en ajouter une, il suffit d'insérer une case à cocher Word (onglet Développeur).
- **Cases cochées d'avance** (section 1) : ce sont de simples caractères `☒` et `☐`, à modifier directement dans le gabarit. `{CASE_REMUNERE}` et `{CASE_NON_REMUNERE}` dépendent du salaire.

## Notes importantes

1. Les placeholders doivent être écrits exactement comme indiqué (sensible à la casse)
2. Les images de signature sont insérées automatiquement avec une taille de 150px × 50px
3. Les clauses conditionnelles changent automatiquement selon si le stage est rémunéré ou non
4. Les dates sont automatiquement formatées en français (ex: "12 janvier 2026")
