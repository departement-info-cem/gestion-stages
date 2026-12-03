import { useState, useCallback } from 'react';
import type { SignatureData, UseSignatureResult } from '../types';

export function useSignature(
  onError: (message: string) => void
): UseSignatureResult {
  const [signature, setSignature] = useState<SignatureData>({
    image: null,
    imageUrl: '',
    signataireName: '',
  });

  const handleSignatureUpload = useCallback(
    async (file: File, signataireName: string) => {
      try {
        const imageUrl: string = URL.createObjectURL(file);
        setSignature({ image: file, imageUrl, signataireName });
      } catch (error) {
        console.error('Erreur lors du chargement de la signature:', error);
        onError('Impossible de charger la signature.');
      }
    },
    [onError]
  );

  return { signature, handleSignatureUpload };
}
