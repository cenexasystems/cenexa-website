import assert from 'node:assert/strict';
import fs from 'node:fs';
import sharp from 'sharp';

const read = (file) => fs.readFileSync(file, 'utf8');
const adminPdf = read('src/app/api/admin/invoices/[id]/pdf/route.ts');
const previewPdf = read('src/app/api/admin/invoices/preview/route.ts');
const publicPdf = read('src/app/api/public/invoices/[invoiceNumber]/pdf/route.ts');
const advancePdf = read('src/app/api/admin/advances/[id]/pdf/route.ts');
const customerPage = read('src/app/invoice/[invoiceNumber]/page.tsx');
const generator = read('src/lib/pdf/invoice-pdf.ts');
const logoLoader = read('src/lib/pdf/cenexa-invoice-logo.ts');

for (const [name, source] of [['admin PDF', adminPdf], ['admin preview', previewPdf], ['customer PDF', publicPdf]]) {
  assert.match(source, /generateInvoicePdf/, `${name} uses canonical invoice generator`);
}
assert.match(adminPdf, /documentFormatVersion/);
assert.match(publicPdf, /documentFormatVersion/);
assert.match(adminPdf, /invoice-pdf-legacy/, 'older issued snapshots keep their historic PDF rendering');
assert.match(publicPdf, /invoice-pdf-legacy/, 'older customer-facing snapshots keep their historic PDF rendering');
assert.match(adminPdf, /invoice\.invoiceType === "ADVANCE_INVOICE"\)\s*\{\s*logoBytes = await getCenexaInvoiceLogoBytes\(\)/, 'admin advance invoices use the approved Cenexa emblem');
assert.match(publicPdf, /invoice\.invoiceType === "ADVANCE_INVOICE"\)\s*\{\s*try \{ logoBytes = await getCenexaInvoiceLogoBytes\(\)/, 'public advance invoices use the approved Cenexa emblem');
assert.match(advancePdf, /getCenexaInvoiceLogoBytes/, 'standalone advance PDFs use the approved Cenexa emblem');
assert.match(logoLoader, /src", "app", "icon\.png"/, 'shared PDF logo loader reads the approved 3D emblem');
assert.doesNotMatch(advancePdf, /public", "images", "cenexa-symbol\.png/, 'standalone advance PDFs do not use the outdated flat emblem');
assert.match(customerPage, /api\/public\/invoices/);
assert.match(customerPage, /<iframe/);
assert.match(customerPage, /openGraph:[\s\S]*cenexa-og\.png/);
assert.match(customerPage, /robots: \{ index: false/);
assert.match(generator, /"ADVANCE"/);
assert.match(generator, /"INVOICE"/);
assert.match(generator, /"CREDIT NOTE"/);
assert.match(generator, /UNISSUED PREVIEW/);
assert.doesNotMatch(generator, /DRAFT TAX INVOICE/);

const og = await sharp('public/images/cenexa-og.png').metadata();
assert.equal(og.width, 1200);
assert.equal(og.height, 630);
assert.equal(og.format, 'png');
console.log('PASS: invoice preview, admin/public PDF and customer page share the canonical document; branded OG asset is 1200x630 PNG.');
