import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import test from 'node:test';
import ts from 'typescript';
const nodeRequire = createRequire(import.meta.url);
// Validation fixtures never enter a public dataset or write photographs to public/.
function contentModules(photoExists = true) {
  const cache = new Map();
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const sandboxModule = { exports: {} }; cache.set(file, sandboxModule);
    vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText, {
      module: sandboxModule, exports: sandboxModule.exports, URL, process: { env: {}, cwd: () => process.cwd() },
      require(name) {
        if (name === 'node:fs') return { existsSync: () => photoExists };
        if (name.startsWith('node:')) return nodeRequire(name);
        return load(name.startsWith('@/') ? path.resolve(name.slice(2) + '.ts') : path.resolve(path.dirname(file), name + '.ts'));
      },
    }, { filename: file });
    return sandboxModule.exports;
  }
  return { ...load(path.resolve('data/projects.ts')), ...load(path.resolve('data/reviews.ts')) };
}
const fixture = {
  approved: true, slug: 'validation-fixture', title: 'Validation fixture only', areaSlug: 'freeport-fl',
  projectType: 'Validation only', service: 'Dumpster Rental', dumpsterSize: '15-yard', description: 'Validation fixture, never published.',
  photographs: [{ src: '/projects/validation-only.webp', alt: 'Validation fixture', width: 800, height: 600, original: true, approved: true }],
  relatedServices: [{ href: '/dumpster-rentals/15-yard', label: 'Rental details' }],
};
test('empty project/review data and missing Google links remain inactive', () => {
  const data = contentModules();
  assert.equal(data.approvedProjects.length, 0);
  assert.equal(data.approvedReviews.length, 0);
  assert.equal(data.googleReviewsReady, false);
});
test('projects require approval, original approved photos, real files, valid dates and existing service links', () => {
  const { projectIsPublishable } = contentModules();
  assert.equal(projectIsPublishable(fixture), true);
  for (const patch of [{ approved: false }, { title: '' }, { photographs: [] }, { completedAt: '2026-02-30' }, { slug: '../unsafe' }, { relatedServices: [{ href: '/missing-page', label: 'Invalid' }] }]) {
    assert.equal(projectIsPublishable({ ...fixture, ...patch }), false);
  }
  for (const patch of [{ original: false }, { approved: false }, { width: 0 }, { src: '/hero-image.png' }]) {
    assert.equal(projectIsPublishable({ ...fixture, photographs: [{ ...fixture.photographs[0], ...patch }] }), false);
  }
  assert.equal(contentModules(false).projectIsPublishable(fixture), false);
});
test('communities without their own page link to an existing county hub', () => {
  const { projectAreaLink } = contentModules();
  assert.equal(projectAreaLink({ ...fixture, areaSlug: 'inlet-beach-fl' }).href, '/service-areas/walton-county-fl');
});
test('review URLs reject unsafe or unrelated destinations', () => {
  const { isGoogleUrl } = contentModules();
  assert.equal(isGoogleUrl('https://www.google.com/maps'), true);
  for (const url of ['javascript:alert(1)', 'http://www.google.com/maps', 'https://google.com.evil.example/', 'https://user:pass@www.google.com/maps', '']) assert.equal(isGoogleUrl(url), false);
});
