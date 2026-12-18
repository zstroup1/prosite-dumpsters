import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file).exports;
  const sandboxModule = { exports: {} }; cache.set(file, sandboxModule);
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, {
    module: sandboxModule, exports: sandboxModule.exports, process: { env: {} },
    require(name) { return load(name.startsWith('@/') ? path.resolve(name.slice(2) + '.ts') : path.resolve(path.dirname(file), name + '.ts')); },
  }, { filename: file });
  return sandboxModule.exports;
}
const { analyticsConfig, analyticsReady, createConversionTracker, recordConversion, analyticsPath } = load(path.resolve('lib/analytics.ts'));
const fixtureConfig = { enabled: true, privacyApproved: true, measurementId: 'G-TESTONLY123' };

test('default analytics is disabled with no invented measurement ID', () => {
  assert.equal(analyticsConfig.enabled, false);
  assert.equal(analyticsConfig.privacyApproved, false);
  assert.equal(analyticsConfig.measurementId, '');
  assert.equal(recordConversion('phone_click'), false);
});
test('all three configuration gates and explicit consent are required', () => {
  let count = 0;
  for (const config of [{ ...fixtureConfig, enabled: false }, { ...fixtureConfig, privacyApproved: false }, { ...fixtureConfig, measurementId: '' }, { ...fixtureConfig, measurementId: 'invalid' }]) {
    assert.equal(analyticsReady(config), false);
    assert.equal(createConversionTracker(config, () => true, () => count++)('phone_click', {}, '/'), false);
  }
  assert.equal(createConversionTracker(fixtureConfig, () => false, () => count++)('phone_click', {}, '/'), false);
  assert.equal(count, 0);
});
test('only allowlisted event parameters survive; personal input and URL data are discarded', () => {
  let result;
  const tracker = createConversionTracker(fixtureConfig, () => true, (event, params) => { result = { event, params }; });
  tracker('quote_submit_success', { service: 'junk_removal', size: '20_yard', name: 'DO NOT SEND', email: 'private@example.com', address: 'Private address', description: 'Private text' }, '/contact?email=private@example.com#private', 'local-only-key');
  assert.equal(JSON.stringify(result), JSON.stringify({ event: 'quote_submit_success', params: { service: 'junk_removal', page_path: '/contact', dumpster_size: '20_yard' } }));
});
test('unknown paths and arbitrary project slugs are redacted', () => {
  assert.equal(analyticsPath('/address/private@example.com'), '/other');
  assert.equal(analyticsPath('/projects/private-person?email=private@example.com'), '/projects/project');
});
test('duplicate successful submissions do not emit duplicate events', () => {
  let count = 0;
  const tracker = createConversionTracker(fixtureConfig, () => true, () => count++);
  assert.equal(tracker('quote_submit_success', { service: 'dumpster_rental' }, '/contact', 'request-1'), true);
  assert.equal(tracker('quote_submit_success', { service: 'dumpster_rental' }, '/contact', 'request-1'), false);
  assert.equal(tracker('quote_submit_success', { service: 'dumpster_rental' }, '/contact', 'request-2'), true);
  assert.equal(count, 2);
});
test('unsuccessful/unknown events are not conversions and consent withdrawal stops emission', () => {
  let consent = true; let count = 0;
  const tracker = createConversionTracker(fixtureConfig, () => consent, () => count++);
  assert.equal(tracker('quote_submit_error', {}, '/contact'), false);
  assert.equal(tracker('phone_click', {}, '/contact'), true);
  consent = false;
  assert.equal(tracker('sms_click', {}, '/contact'), false);
  assert.equal(count, 1);
});
