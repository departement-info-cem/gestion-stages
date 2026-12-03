import type { SignatureImage, WordImage } from "../types";

const EXTENSIONS: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/gif": ".gif",
};

const WIDTH_CM: number = 4;
const HEIGHT_CM: number = 1.5;

/**
 * Prépare une signature pour son insertion dans un document Word
 */
export function createWordImage(signature: SignatureImage): WordImage {
  return {
    width: WIDTH_CM,
    height: HEIGHT_CM,
    data: new Uint8Array(signature.image),
    extension: EXTENSIONS[signature.mimeType] ?? ".png",
  };
}
