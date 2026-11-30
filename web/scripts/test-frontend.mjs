import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function read(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function fetchStatus(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        res.resume();
        resolve({ status: res.statusCode || 0, headers: res.headers });
      })
      .on('error', reject);
  });
}

async function runTests() {
  console.log('=== OD Realtor Frontend Verification & Security Test Suite ===');

  // 1. Verify no temporary fix/refactor scripts remain and logo filenames match Linux case sensitivity
  const rootFiles = fs.readdirSync(ROOT);
  const strayFixFiles = rootFiles.filter((f) => /^(fix\d*|refactor|add_page_animations|add_serial_numbers|create_legal_pages)\.js$/i.test(f));
  assert.equal(strayFixFiles.length, 0, `Temporary fix scripts still exist: ${strayFixFiles.join(', ')}`);
  const publicFiles = fs.readdirSync(path.join(ROOT, 'public'));
  assert.ok(publicFiles.includes('realtor.png'), 'public/realtor.png must exist with exact lowercase casing');
  assert.ok(publicFiles.includes('realtors.png'), 'public/realtors.png must exist with exact lowercase casing');
  console.log('[PASS] Clean root files and exact-case public logo assets verified');

  // 2. Verify dual-domain Gateway config & routing
  const envFile = read('src/config/env.ts');
  assert.ok(envFile.includes('realtorDomain'), 'env.ts must export realtorDomain');
  assert.ok(envFile.includes('realtorsDomain'), 'env.ts must export realtorsDomain');

  const homePage = read('src/app/page.tsx');
  assert.ok(homePage.includes('AnimatedPortal'), 'Home page must render AnimatedPortal');
  const showcase = read('src/components/PortalGatewayShowcase.tsx');
  assert.ok(showcase.includes('"/realtor"'), 'PortalGatewayShowcase must link to /realtor');
  assert.ok(showcase.includes('"/realtors"'), 'PortalGatewayShowcase must link to /realtors');

  const navbar = read('src/components/hub/HubNavbar.tsx');
  assert.ok(navbar.includes('href="/"'), 'HubNavbar main Gateway logo must link to /');
  console.log('[PASS] Dual-domain gateway routing & navbar structure verified');

  // 3. Verify security hardening in frontend components
  const authGuard = read('src/app/admin/components/AdminAuthGuard.tsx');
  assert.equal(authGuard.includes('token.length > 20'), false, 'AdminAuthGuard must not allow offline token length bypass');

  const nextConfig = read('next.config.mjs');
  assert.ok(nextConfig.includes('poweredByHeader: false'), 'next.config.mjs must disable x-powered-by');
  assert.ok(nextConfig.includes('X-Frame-Options'), 'next.config.mjs must set X-Frame-Options');
  assert.ok(nextConfig.includes('X-Content-Type-Options'), 'next.config.mjs must set X-Content-Type-Options');

  const tabsDir = path.join(ROOT, 'src/app/admin/components/tabs');
  const tabFiles = fs.readdirSync(tabsDir).filter((f) => f.endsWith('.tsx'));
  assert.ok(tabFiles.length > 0);
  for (const file of tabFiles) {
    const content = fs.readFileSync(path.join(tabsDir, file), 'utf8');
    assert.equal(content.includes('fetch(getApiUrl('), false, `Admin tab ${file} must use adminFetch with auth token`);
    assert.ok(content.includes('adminFetch'), `Admin tab ${file} must use adminFetch`);
  }
  console.log(`[PASS] All ${tabFiles.length} admin tabs & Next.js security headers verified`);

  // 4. Optional live HTTP route & header smoke tests when TEST_WEB_URL is active
  const testWebUrl = process.env.TEST_WEB_URL;
  if (testWebUrl) {
    const routes = ['/', '/realtor', '/realtors', '/properties', '/reels', '/contact', '/admin', '/realtor.png', '/realtors.png'];
    for (const r of routes) {
      const res = await fetchStatus(`${testWebUrl}${r}`);
      assert.equal(res.status, 200, `Expected 200 for ${r}, got ${res.status}`);
      assert.equal(res.headers['x-powered-by'], undefined, 'x-powered-by header must be absent');
      if (!r.endsWith('.png')) {
        assert.equal(res.headers['x-content-type-options'], 'nosniff');
        assert.equal(res.headers['x-frame-options'], 'DENY');
      }
    }
    console.log(`[PASS] Live HTTP route & security header smoke tests passed on ${testWebUrl}`);
  } else {
    console.log('[INFO] TEST_WEB_URL not set; static & security checks completed');
  }

  console.log('=== ALL FRONTEND TESTS PASSED ===');
}

runTests().catch((err) => {
  console.error('[FAIL] Frontend test suite failed:', err);
  process.exit(1);
});
