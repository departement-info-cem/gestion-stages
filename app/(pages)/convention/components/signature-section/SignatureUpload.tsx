import { useId, useState, type ChangeEvent } from 'react';
import type { SignatureData, SignatureUploadHandler } from '../../types';
import styles from './SignatureUpload.module.css';

interface SignatureUploadProps {
  title: string;
  signature: SignatureData;
  onUpload: SignatureUploadHandler;
}

export function SignatureUpload({ title, signature, onUpload }: SignatureUploadProps) {
  const id: string = useId();
  const [name, setName] = useState<string>(signature.signataireName);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const file: File | undefined = event.target.files?.[0];
    if (file) {
      onUpload(file, name);
    }
  };

  const handleNameBlur = (): void => {
    // Mettre à jour le nom si une image existe
    if (signature.image) {
      onUpload(signature.image, name);
    }
  };

  return (
    <div className={styles.signatureBlock}>
      <h3 className={styles.signatureTitle}>{title}</h3>

      <div className={styles.inputGroup}>
        <label htmlFor={`${id}-file`} className={styles.label}>
          Image de la signature
        </label>
        <input
          type="file"
          id={`${id}-file`}
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleFileChange}
          className={styles.fileInput}
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor={`${id}-name`} className={styles.label}>
          Nom complet du signataire
        </label>
        <input
          type="text"
          id={`${id}-name`}
          value={name}
          onChange={(event) => setName(event.target.value)}
          onBlur={handleNameBlur}
          placeholder="Ex: Jean Dupont"
          className={styles.textInput}
        />
      </div>

      {signature.imageUrl && (
        <div className={styles.preview}>
          <p className={styles.previewLabel}>Aperçu:</p>
          <img
            src={signature.imageUrl}
            alt={`Signature : ${title}`}
            className={styles.previewImage}
          />
        </div>
      )}
    </div>
  );
}
