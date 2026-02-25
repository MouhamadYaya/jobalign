import * as pdf from 'pdf-parse';

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  // @ts-ignore
  const data = await pdf(buffer);
  return data.text;
}
