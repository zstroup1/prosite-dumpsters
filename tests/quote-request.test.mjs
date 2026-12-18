import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';
import { createRequire } from 'node:module';
const nodeRequire = createRequire(import.meta.url);

// Execute the real TypeScript validation/route with a mocked Resend boundary.
// No test reads a real API key or sends network email.
function loadQuotes({ configured = true, deliveryError = false, throws = false } = {}) {
  const sent = [];
  const sendOptions = [];
  const cache = new Map();
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const sandboxModule = { exports: {} };
    cache.set(file, sandboxModule);
    const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    }).outputText;
    vm.runInNewContext(js, {
      module: sandboxModule, exports: sandboxModule.exports, Request, Response, URL, TextDecoder, Uint8Array,
      process: { env: configured ? { RESEND_API_KEY: 'test-only', RESEND_FROM_EMAIL: 'test@example.com' } : {} },
      console: { error() {} },
      require(name) {
        if (name === 'resend') return { Resend: class {
          emails = { send: async (message, options) => {
            sendOptions.push(options);
            sent.push(message);
            if (throws) throw new Error('Mock delivery failure');
            return { error: deliveryError ? { message: 'Mock delivery failure' } : null };
          } };
        } };
        if (name.startsWith('@/')) return load(path.resolve(name.slice(2) + '.ts'));
        if (name.startsWith('.')) return load(path.resolve(path.dirname(file), name + '.ts'));
        return nodeRequire(name);
      },
    }, { filename: file });
    return sandboxModule.exports;
  }
  return {
    ...load(path.resolve('lib/quote-request.ts')),
    ...load(path.resolve('app/api/quote-request/route.ts')),
    sent, sendOptions,
  };
}
const contact = {
  firstName: 'Test', lastName: 'Customer', phone: '(850) 555-0100', email: 'test@example.com',
  projectAddress: 'Test address', city: 'Freeport', zipCode: '32439',
};
const rental = {
  ...contact, service: 'Dumpster Rental', projectType: 'Remodeling', dumpsterSize: '15 Yard',
  preferredDeliveryDate: '2027-01-20', rentalTimeframe: 'Up to 7 days', projectDetails: 'Renovation debris',
};
const junk = { ...contact, service: 'Junk Removal', materialsDescription: 'Items to review for removal' };
const request = (payload) => new Request('http://localhost/api/quote-request', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
});

test('rental fields and legacy payloads remain accepted', () => {
  const { parseQuoteRequest } = loadQuotes();
  assert.equal(parseQuoteRequest(rental).service, 'Dumpster Rental');
  const { service, ...legacy } = rental;
  assert.equal(parseQuoteRequest(legacy).service, service);
  assert.equal(parseQuoteRequest(legacy).zipCode, '32439');
  for (const dumpsterSize of ['Not Sure', '15 Yard', '20 Yard', '30 Yard']) {
    for (const rentalTimeframe of ['Up to 7 days', 'Up to 30 days']) {
      assert.ok(parseQuoteRequest({ ...rental, dumpsterSize, rentalTimeframe }));
    }
  }
});

test('rental details are optional but provided enums, dates, and bounds are enforced', () => {
  const { parseQuoteRequest } = loadQuotes();
  const minimal = parseQuoteRequest({ firstName: 'Test Customer', phone: '8505550100', projectAddress: 'Freeport project location' });
  assert.ok(minimal);
  assert.equal(minimal.dumpsterSize, 'Not Sure');
  assert.equal(minimal.email, '');
  assert.equal(minimal.preferredDeliveryDate, '');
  assert.equal(minimal.rentalTimeframe, '');
  for (const field of ['projectType', 'dumpsterSize', 'preferredDeliveryDate', 'rentalTimeframe', 'projectDetails']) {
    const payload = { ...rental }; delete payload[field];
    assert.ok(parseQuoteRequest(payload), field);
  }
  for (const patch of [
    { projectType: 'Unapproved project type' }, { dumpsterSize: '100 Yard' }, { rentalTimeframe: 'Forever' },
    { preferredDeliveryDate: '2027-02-30' }, { preferredDeliveryDate: 'not-a-date' }, { projectDetails: 'x'.repeat(4001) },
  ]) assert.equal(parseQuoteRequest({ ...rental, ...patch }), null);
});

test('junk removal requires materials but not container fields, amount, or date', () => {
  const { parseQuoteRequest } = loadQuotes();
  const parsed = parseQuoteRequest(junk);
  assert.equal(parsed.service, 'Junk Removal');
  assert.equal(parsed.preferredServiceDate, '');
  assert.equal(parsed.estimatedAmount, '');
  assert.equal('dumpsterSize' in parsed, false);
  assert.equal('rentalTimeframe' in parsed, false);
  assert.equal(parseQuoteRequest({ ...junk, materialsDescription: '   ' }), null);
  assert.equal(parseQuoteRequest({ ...junk, materialsDescription: 'x'.repeat(4001) }), null);
  assert.ok(parseQuoteRequest({ ...junk, dumpsterSize: '', rentalTimeframe: '', projectType: '' }));
});

test('optional junk details retain bounds and strict date/type validation', () => {
  const { parseQuoteRequest } = loadQuotes();
  assert.ok(parseQuoteRequest({ ...junk, estimatedAmount: '3 items', preferredServiceDate: '2027-01-20', additionalInformation: 'Call about access' }));
  for (const patch of [
    { estimatedAmount: 'x'.repeat(1001) }, { estimatedAmount: {} },
    { preferredServiceDate: '2027-02-30' }, { preferredServiceDate: 'tomorrow' }, { preferredServiceDate: null },
    { additionalInformation: 'x'.repeat(4001) }, { additionalInformation: [] },
  ]) assert.equal(parseQuoteRequest({ ...junk, ...patch }), null);
});

test('shared contact validation and service dispatch reject malformed requests', () => {
  const { parseQuoteRequest } = loadQuotes();
  for (const payload of [null, [], 'text', 42, {}]) assert.equal(parseQuoteRequest(payload), null);
  for (const service of ['', 'Other', null, {}, ['Junk Removal']]) {
    assert.equal(parseQuoteRequest({ ...rental, service }), null);
  }
  for (const base of [rental, junk]) {
    for (const patch of [
      { firstName: '' }, { lastName: 'x'.repeat(101) }, { phone: '123' }, { phone: '1'.repeat(16) },
      { email: 'invalid' }, { email: 'a@example.com\nBcc:other@example.com' },
      { projectAddress: 'x'.repeat(201) }, { city: {} }, { zipCode: '3245' }, { zipCode: '324590' },
    ]) assert.equal(parseQuoteRequest({ ...base, ...patch }), null);
  }
});

test('both services send distinct plain-text emails through the existing recipient and reply-to', async () => {
  const { POST, sent } = loadQuotes();
  for (const payload of [rental, junk]) {
    const response = await POST(request(payload));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
  }
  assert.equal(sent.length, 2);
  for (const [index, service] of ['Dumpster Rental', 'Junk Removal'].entries()) {
    const mail = sent[index];
    assert.equal(JSON.stringify(mail.to), JSON.stringify(['zach@prositedumpsters.com']));
    assert.equal(mail.replyTo, contact.email);
    assert.ok(mail.subject.includes(service));
    assert.ok(mail.text.includes(`Service: ${service}`));
    assert.ok(mail.text.includes('ZIP code: 32439'));
    assert.equal('html' in mail, false);
  }
  assert.ok(sent[0].text.includes('Dumpster size: 15 Yard'));
  assert.ok(sent[1].text.includes('Materials to remove:'));
  assert.equal(sent[1].text.includes('Dumpster size:'), false);
  assert.equal(sent[1].text.includes('Rental timeframe:'), false);
});

test('invalid requests cannot reach email delivery', async () => {
  const { POST, sent } = loadQuotes();
  assert.equal((await POST(request({}))).status, 400);
  assert.equal((await POST(request({ ...junk, materialsDescription: '' }))).status, 400);
  assert.equal((await POST(new Request('http://localhost/api/quote-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: 'bad-json' }))).status, 400);
  assert.equal(sent.length, 0);
});

test('configuration and Resend failures preserve failure responses', async () => {
  const missing = loadQuotes({ configured: false });
  assert.equal((await missing.POST(request(junk))).status, 503);
  assert.equal(missing.sent.length, 0);
  for (const options of [{ deliveryError: true }, { throws: true }]) {
    const { POST } = loadQuotes(options);
    assert.equal((await POST(request(junk))).status, 502);
  }
});


test('minimal junk inquiry needs no email, date, amount, city, ZIP, or last name', () => {
  const { parseQuoteRequest } = loadQuotes();
  const parsed = parseQuoteRequest({ service: 'Junk Removal', firstName: 'Test Customer', phone: '8505550100', projectAddress: 'Santa Rosa Beach project', materialsDescription: 'Items for review' });
  assert.ok(parsed);
  assert.equal(parsed.email, '');
  assert.equal(parsed.lastName, '');
  assert.equal(parsed.city, '');
  assert.equal(parsed.zipCode, '');
  assert.equal(parsed.additionalInformation, '');
});

test('no-email quotes omit Reply-To while preserving phone follow-up and recipient', async () => {
  const { POST, sent } = loadQuotes();
  const minimal = { firstName: 'Test Customer', phone: '8505550100', projectAddress: 'Project location' };
  for (const payload of [minimal, { ...minimal, service: 'Junk Removal', materialsDescription: 'Items for review' }]) {
    assert.equal((await POST(request(payload))).status, 200);
  }
  assert.equal(sent.length, 2);
  for (const mail of sent) {
    assert.equal('replyTo' in mail, false);
    assert.equal(JSON.stringify(mail.to), JSON.stringify(['zach@prositedumpsters.com']));
    assert.ok(mail.text.includes('Phone: 8505550100'));
    assert.ok(mail.text.includes('Email: Not provided; follow up by phone'));
    assert.equal(mail.text.includes('undefined'), false);
  }
});

test('optional fields reject malformed supplied values instead of silently discarding them', () => {
  const { parseQuoteRequest } = loadQuotes();
  for (const base of [rental, junk]) {
    for (const patch of [{ email: null }, { email: {} }, { city: [] }, { lastName: {} }, { zipCode: 'abcde' }]) {
      assert.equal(parseQuoteRequest({ ...base, ...patch }), null);
    }
  }
  for (const patch of [{ projectType: {} }, { rentalTimeframe: null }, { preferredDeliveryDate: '2027-02-30' }, { projectDetails: 'x'.repeat(4001) }]) assert.equal(parseQuoteRequest({ ...rental, ...patch }), null);
});


test('security rejects cross-site requests, wrong media, oversized bodies and spam without sending', async () => {
  const { POST, sent } = loadQuotes();
  const make = (headers, body = JSON.stringify(rental)) => new Request('http://localhost/api/quote-request', { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body });
  for (const [req, status] of [
    [make({ Origin: 'https://attacker.example' }), 403],
    [make({ 'Sec-Fetch-Site': 'cross-site' }), 403],
    [make({ 'Content-Type': 'text/plain' }), 415],
    [make({ 'Content-Length': '65537' }), 413],
    [make({}, 'x'.repeat(65537)), 413],
    [make({ 'Content-Length': 'invalid' }), 400],
    [make({ 'Idempotency-Key': 'short' }), 400],
    [request({ ...rental, companyWebsite: 'spam.example' }), 400],
    [request({ ...rental, firstName: 'Name\r\nBcc: injected' }), 400],
  ]) {
    const response = await POST(req);
    assert.equal(response.status, status);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
  assert.equal(sent.length, 0);
  assert.equal((await POST(make({ Origin: 'http://localhost' }))).status, 200);
});


test('stable request keys reach the mocked Resend idempotency option; legacy keys remain optional', async () => {
  const { POST, sendOptions } = loadQuotes();
  const key = '12345678-1234-1234-1234-123456789012';
  const req = () => new Request('http://localhost/api/quote-request', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key }, body: JSON.stringify(rental) });
  assert.equal((await POST(req())).status, 200);
  assert.equal((await POST(req())).status, 200);
  assert.equal(sendOptions[0].idempotencyKey, 'prosite-quote-' + key);
  assert.equal(sendOptions[1].idempotencyKey, sendOptions[0].idempotencyKey);
  assert.equal((await POST(request(rental))).status, 200);
  assert.equal(sendOptions[2], undefined);
});
