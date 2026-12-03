import type { UseSignatureResult } from '../../types';
import styles from './SignatureSection.module.css';
import { SectionTile } from '@/app/components/section-tile/SectionTile';
import { SignatureUpload } from './SignatureUpload';

interface SignatureSectionProps {
  directeur: UseSignatureResult;
  coordonnateur: UseSignatureResult;
}

export function SignatureSection({ directeur, coordonnateur }: SignatureSectionProps) {
  return (
    <SectionTile title="7. Téléversement des signatures">
      <p className={styles.description}>
        Formats acceptés: PNG ou JPEG
      </p>

      <div className={styles.signaturesGrid}>
        <SignatureUpload
          title="Directeur adjoint"
          signature={directeur.signature}
          onUpload={directeur.handleSignatureUpload}
        />
        <SignatureUpload
          title="Coordination de stage"
          signature={coordonnateur.signature}
          onUpload={coordonnateur.handleSignatureUpload}
        />
      </div>
    </SectionTile>
  );
}
