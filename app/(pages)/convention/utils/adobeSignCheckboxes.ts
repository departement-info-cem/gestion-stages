import JSZip from "jszip";

const DOCX_MIME_TYPE: string =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const DOCUMENT_PATH: string = "word/document.xml";

/** Contrôle de contenu Word, dont les cases à cocher */
const CONTENT_CONTROL: RegExp = /<w:sdt>[\s\S]*?<\/w:sdt>/g;

/** Nombre de définitions par ligne : une balise ne doit jamais être coupée */
const DEFINITIONS_PER_LINE: number = 15;

/** Tailles en demi-points (Adobe Sign exige au moins 2 points) */
const CHECKBOX_SIZE: number = 21;
const TAG_SIZE: number = 5;

/** Lignes très basses, pour ne pas ajouter de page à la fin du document */
const DEFINITION_PARAGRAPH_PROPERTIES: string =
  '<w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/>' +
  `<w:rPr><w:sz w:val="${TAG_SIZE}"/><w:szCs w:val="${TAG_SIZE}"/></w:rPr></w:pPr>`;

function textRun(text: string, size: number, color: string = "auto"): string {
  return (
    '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:noProof/>' +
    `<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr>` +
    `<w:t xml:space="preserve">${text}</w:t></w:r>`
  );
}

/**
 * Balise courte placée là où se trouvait la case. Adobe Sign prend la hauteur
 * du champ de la première accolade et sa largeur de toute la balise : le reste
 * est donc écrit en très petit, pour garder la taille d'une case.
 */
function referenceRuns(name: string): string {
  return textRun("{", CHECKBOX_SIZE) + textRun(`{$${name}}}`, TAG_SIZE);
}

/** Définitions des balises courtes, en blanc à la fin du document */
function definitionParagraphs(names: string[]): string {
  const paragraphs: string[] = [];
  for (let i = 0; i < names.length; i += DEFINITIONS_PER_LINE) {
    const line: string = names
      .slice(i, i + DEFINITIONS_PER_LINE)
      .map((name) => `{{#${name}=[]${name}_es_:signer1}}`)
      .join(" ");
    paragraphs.push(
      `<w:p>${DEFINITION_PARAGRAPH_PROPERTIES}${textRun(line, TAG_SIZE, "FFFFFF")}</w:p>`
    );
  }
  return paragraphs.join("");
}

/**
 * Remplace les cases à cocher Word par des cases Adobe Acrobat Sign, que
 * l'entreprise (premier signataire) peut cocher en ligne.
 */
export function convertCheckboxes(documentXml: string): string {
  const names: string[] = [];
  const converted: string = documentXml.replace(CONTENT_CONTROL, (control) => {
    if (!control.includes("<w14:checkbox>")) return control;
    const name: string = `c${names.length + 1}`;
    names.push(name);
    return referenceRuns(name);
  });

  // Les propriétés de section ferment toujours le corps du document
  const end: number = converted.lastIndexOf("<w:sectPr");
  return converted.slice(0, end) + definitionParagraphs(names) + converted.slice(end);
}

/**
 * Convertit les cases à cocher d'un fichier Word. Un document qui n'en
 * contient pas est rendu tel quel.
 */
export async function addAdobeSignCheckboxes(docx: Uint8Array): Promise<Blob> {
  const zip: JSZip = await JSZip.loadAsync(docx);
  const documentXml: string = (await zip.file(DOCUMENT_PATH)?.async("string")) ?? "";

  if (!documentXml.includes("<w14:checkbox>")) {
    return new Blob([new Uint8Array(docx)], { type: DOCX_MIME_TYPE });
  }

  zip.file(DOCUMENT_PATH, convertCheckboxes(documentXml));
  return zip.generateAsync({
    type: "blob",
    mimeType: DOCX_MIME_TYPE,
    compression: "DEFLATE",
  });
}
