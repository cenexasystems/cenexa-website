import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.TEST_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto(`${base}/careers`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  assert.equal(await page.getByRole('heading', { name: 'Build real projects. Grow your career.' }).count(), 1);
  assert.equal(await page.getByRole('heading', { name: 'Application details' }).count(), 1);
  assert.equal(await page.getByLabel('Preferred service domain').count(), 1);
  const serviceDomains = await page.locator('select[name="roleApplied"] option').allTextContents();
  for (const domain of ['Website Development', 'Custom & Billing Software', 'AI Automation', 'WhatsApp Chatbot', 'Digital Marketing', 'Other']) {
    assert.ok(serviceDomains.includes(domain), `internship dropdown must include ${domain}`);
  }
  assert.ok(!serviceDomains.includes('Full Stack Web Development'), 'public dropdown must not show retired internship tracks');
  assert.equal(await page.locator('#main-content').evaluate(element => element.scrollWidth <= element.clientWidth), true, 'mobile Careers page must not overflow');
  assert.equal(await page.getByText('cenexasystems@gmail.com').count() > 0, true);
  assert.equal(await page.getByRole('heading', { name: /Full-Time Positions/ }).count(), 0);

  await page.getByRole('button', { name: 'Reject', exact: true }).click().catch(() => {});
  const careerEnquiry = await page.getByRole('link', { name: 'Career enquiry' }).first().getAttribute('href');
  assert.match(careerEnquiry, /^https:\/\/(?:wa\.me\/919994981576|web\.whatsapp\.com\/send\?phone=919994981576)/);
  assert.match(decodeURIComponent(careerEnquiry), /internship/i);
  await page.getByLabel('Preferred service domain').selectOption('Website Development');
  await page.getByLabel('Preferred service domain').selectOption('Meta Ads Management');
  await page.getByLabel('Full name').fill('UI Synthetic Applicant');
  await page.getByLabel('Email address').fill('not-an-email');
  await page.getByLabel('Email address').blur();
  assert.equal(await page.getByLabel('Email address').evaluate(input => input.validity.valid), false);
  await page.getByLabel('Email address').fill('synthetic@example.com');
  await page.getByLabel('Phone number').fill('bad');
  await page.getByLabel('Phone number').blur();
  assert.equal(await page.getByLabel('Phone number').evaluate(input => input.validity.valid), false);

  await page.route('**/api/public/internships', route => route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ success: true, applicationCode: 'APP-2026-SYNTHETIC-001', fullName: 'UI Synthetic Applicant', roleApplied: 'Meta Ads Management', createdAt: '2026-12-15T12:00:00.000Z' }) }));
  await page.getByLabel('Phone number').fill('+91 99999 11111');
  await page.getByLabel('College or institution').fill('Synthetic Test College');
  await page.locator('input[type=file]').setInputFiles({ name: 'resume.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\nsynthetic test only') });
  await page.getByLabel(/consent/i).check();
  await page.getByRole('button', { name: /Submit application/ }).click();
  await page.getByRole('dialog').waitFor({ state: 'visible' });
  assert.equal(await page.getByText('APP-2026-SYNTHETIC-001').isVisible(), true);
  assert.equal(await page.getByText('Meta Ads Management', { exact: true }).count() > 0, true);
  const internshipWa = await page.getByRole('link', { name: 'Continue on WhatsApp' }).getAttribute('href');
  assert.match(internshipWa, /^https:\/\/(?:wa\.me\/919994981576|web\.whatsapp\.com\/send\?phone=919994981576)/);
  assert.ok(decodeURIComponent(internshipWa).includes('APP-2026-SYNTHETIC-001'));
  await page.unroute('**/api/public/internships');

  await page.goto(`${base}/contact`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  assert.equal(await page.getByText('cenexasystems@gmail.com').count() > 0, true);
  const generalWa = await page.locator('a[aria-label="Chat with Cenexa Systems on WhatsApp"]').first().getAttribute('href');
  assert.match(decodeURIComponent(generalWa), /book a Free Consultation/i);
  const serviceSamples = [
    ['website-development', 'professional website'],
    ['billing-software', 'Custom & Billing Software'],
    ['custom-software', 'Custom & Billing Software'],
    ['ai-automation', 'AI automation'],
    ['whatsapp-chatbot', 'WhatsApp chatbot'],
    ['digital-marketing', 'Facebook and Instagram advertising'],
  ];
  for (const [slug, expectedText] of serviceSamples) {
    await page.goto(`${base}/services/${slug}`, { waitUntil: 'domcontentloaded', timeout: 45000 });
    const serviceWa = await page.getByRole('link', { name: 'Ask on WhatsApp' }).getAttribute('href');
    assert.match(serviceWa, /^https:\/\/(?:wa\.me\/919994981576|web\.whatsapp\.com\/send\?phone=919994981576)/);
    assert.ok(decodeURIComponent(serviceWa).toLowerCase().includes(expectedText.toLowerCase()), `${slug} message must describe the selected service`);
  }
  await page.goto(`${base}/contact`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  assert.equal(await page.getByRole('heading', { name: 'Request a free consultation' }).count(), 1);
  assert.equal(await page.getByRole('button', { name: 'Continue on WhatsApp' }).count(), 1);
  assert.equal(await page.getByLabel('Website Development').count(), 1);
  assert.equal(await page.getByLabel('AI Automation & WhatsApp Chatbots').count(), 1);
  assert.equal(await page.locator('#main-content').evaluate(element => element.scrollWidth <= element.clientWidth), true, 'mobile Contact page must not overflow');

  const invalidFile = await page.request.post(`${base}/api/public/internships`, { multipart: { fullName: 'Synthetic Applicant', roleApplied: 'Full Stack Web Development', college: 'Synthetic College', phone: '9999999999', email: 'synthetic@example.com', submissionId: 'bb3b96c5-64d1-482a-b31f-598ce72c1ce3', consent: 'true', resume: { name: 'resume.pdf', mimeType: 'application/pdf', buffer: Buffer.from('not a pdf') } } });
  assert.equal(invalidFile.status(), 400);
  assert.match((await invalidFile.json()).error, /valid PDF/i);
  const unauthorizedResume = await page.request.get(`${base}/api/admin/internships/resume?path=admin-uploads%2Ftest.pdf`);
  assert.equal(unauthorizedResume.status(), 401);

  assert.deepEqual(errors, [], 'no uncaught client errors');
  console.log('PASS Careers responsive layout, service-domain selection, working WhatsApp career enquiry, client validation, stubbed application success UI, contact WhatsApp form, invalid PDF rejection, unauthorized resume denial. Database persistence and administrator retrieval were not simulated as runtime success.');
} finally {
  await browser.close();
}
