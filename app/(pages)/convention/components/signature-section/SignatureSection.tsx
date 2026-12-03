import { useState, type ChangeEvent } from 'react';
import { SignatureData } from '../../types';
import styles from './SignatureSection.module.css';
import { SectionTile } from '@/app/components/section-tile/SectionTile';

interface SignatureSectionProps {
  directeur: SignatureData;
  onSignatureUpload: (file: File, signataireName: string) => void;
}

export function SignatureSection({
  directeur,
  onSignatureUpload,
}: SignatureSectionProps) {
  // État local pour le nom du signataire
  const [directeurName, setDirecteurName] = useState<string>(directeur.signataireName || '');

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file: File | undefined = event.target.files?.[0];
    if (file) {
      onSignatureUpload(file, directeurName);
    }
  };

  const handleNameBlur = () => {
    // Mettre à jour le nom si une image existe
    if (directeur.image) {
      onSignatureUpload(directeur.image, directeurName);
    }
  };

  return (
    <SectionTile title="7. Téléversement de la signature">
      <p className={styles.description}>
        Formats acceptés: PNG ou JPEG
      </p>

      <div className={styles.signatureBlock}>
        <h3 className={styles.signatureTitle}>Directeur adjoint</h3>

        <div className={styles.inputGroup}>
          <label htmlFor="directeur-file" className={styles.label}>
            Image de la signature
          </label>
          <input
            type="file"
            id="directeur-file"
            accept="image/png,image/jpeg,image/jpg"
            onChange={handleFileChange}
            className={styles.fileInput}
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="directeur-name" className={styles.label}>
            Nom complet du signataire
          </label>
          <input
            type="text"
            id="directeur-name"
            value={directeurName}
            onChange={(e) => setDirecteurName(e.target.value)}
            onBlur={handleNameBlur}
            placeholder="Ex: Jean Dupont"
            className={styles.textInput}
          />
        </div>

        {directeur.imageUrl && (
          <div className={styles.preview}>
            <p className={styles.previewLabel}>Aperçu:</p>
            <img
              src={directeur.imageUrl}
              alt="Signature du directeur"
              className={styles.previewImage}
            />
          </div>
        )}
      </div>
    </SectionTile>
  );
}
