import { readFile } from "node:fs/promises";
import path from "node:path";

/** Loads the original standalone 3D Cenexa logo symbol for static PDF documents. */
export async function getCenexaInvoiceLogoBytes(): Promise<Uint8Array> {
  const png = await readFile(path.join(process.cwd(), "src", "app", "icon.png"));
  return new Uint8Array(png);
}
