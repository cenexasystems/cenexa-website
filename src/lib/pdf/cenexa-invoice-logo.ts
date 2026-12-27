import { readFile } from "node:fs/promises";
import path from "node:path";

/** Loads the original standalone Cenexa logo symbol for static PDF documents. */
export async function getCenexaInvoiceLogoBytes(): Promise<Uint8Array> {
  const png = await readFile(path.join(process.cwd(), "public", "images", "cenexa-symbol.png"));
  return new Uint8Array(png);
}
