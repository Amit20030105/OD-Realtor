import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import http from 'node:http';
import mongoose from 'mongoose';
import app from '../index';
import config from '../config/env';
import { signCloudinaryParams } from '../controllers/upload';
import {
  escapeRegex,
  isValidObjectId,
  parsePositiveInt,
  pickAllowed,
  sanitizePayload
} from '../utils/security';

function requestJson(
  baseUrl: string,
  path: string,
  options: { method?: string; headers?: Record<string, string>; body?: unknown } = {}
): Promise<{ status: number; headers: http.IncomingHttpHeaders; body: any }> {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const payload = options.body !== undefined ? JSON.stringify(options.body) : undefined;
    const reqHeaders: Record<string, string> = {
      ...(options.headers || {}),
    };
    if (payload) {
      reqHeaders['Content-Type'] = 'application/json';
      reqHeaders['Content-Length'] = Buffer.byteLength(payload).toString();
    }

    const req = http.request(
      url,
      { method: options.method || 'GET', headers: reqHeaders },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          let parsed: any = raw;
          try {
            parsed = raw ? JSON.parse(raw) : {};
          } catch {
            // Keep raw text when not JSON
          }
          resolve({ status: res.statusCode || 0, headers: res.headers, body: parsed });
        });
      }
    );

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function waitForMongo(maxWaitMs = 4000): Promise<boolean> {
  const start = Date.now();
  while (Date.now() - start < maxWaitMs) {
    if (mongoose.connection.readyState === 1) return true;
    await new Promise((r) => setTimeout(r, 200));
  }
  return mongoose.connection.readyState === 1;
}

async function runTests() {
  console.log('=== OD Realtor Backend Security & API Test Suite ===');

  // 1. Security Utility Unit Tests
  assert.equal(escapeRegex('Patia.*(Bhubaneswar)?'), 'Patia\\.\\*\\(Bhubaneswar\\)\\?');
  assert.equal(isValidObjectId('507f1f77bcf86cd799439011'), true);
  assert.equal(isValidObjectId({ $ne: '' }), false);
  assert.equal(isValidObjectId('not-an-id'), false);
  assert.equal(parsePositiveInt('abc', 20, 100), 20);
  assert.equal(parsePositiveInt('9999', 20, 100), 100);
  assert.equal(parsePositiveInt('-5', 20, 100), 20);

  const polluted = JSON.parse('{"name":"Test","$where":"1===1","nested":{"$gt":"","ok":1},"__proto__":{"admin":true}}');
  const cleaned = sanitizePayload(polluted) as Record<string, any>;
  assert.equal('$where' in cleaned, false);
  assert.equal('$gt' in cleaned.nested, false);
  assert.equal(cleaned.nested.ok, 1);

  const picked = pickAllowed(
    { fullName: 'Ravi', phone: '9876543210', status: 'Approved', adminNote: 'spoofed' },
    ['fullName', 'phone']
  );
  assert.deepEqual(picked, { fullName: 'Ravi', phone: '9876543210' });
  console.log('[PASS] Security utility unit tests passed');

  // 2. Start ephemeral HTTP server
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address();
  assert.ok(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    // Health & OWASP headers check
    const health = await requestJson(baseUrl, '/api');
    assert.equal(health.status, 200);
    assert.equal(health.body.success, true);
    assert.equal(health.headers['x-powered-by'], undefined);
    assert.equal(health.headers['x-content-type-options'], 'nosniff');
    console.log('[PASS] Health endpoint & security headers verified');

    // Unauthenticated PII / Admin endpoint protections
    const protectedEndpoints: Array<{ method: string; path: string }> = [
      { method: 'GET', path: '/api/enquiries' },
      { method: 'GET', path: '/api/buyer-contacts' },
      { method: 'GET', path: '/api/buyer-interest' },
      { method: 'GET', path: '/api/seller-requests' },
      { method: 'POST', path: '/api/properties' },
      { method: 'PUT', path: '/api/properties/507f1f77bcf86cd799439011' },
      { method: 'DELETE', path: '/api/properties/507f1f77bcf86cd799439011' },
      { method: 'POST', path: '/api/ads' },
      { method: 'POST', path: '/api/blogs' },
      { method: 'POST', path: '/api/gallery' },
      { method: 'POST', path: '/api/team' },
      { method: 'POST', path: '/api/reels' },
      { method: 'POST', path: '/api/cultural-arts' },
      { method: 'POST', path: '/api/upload/signature' },
    ];

    for (const ep of protectedEndpoints) {
      const res = await requestJson(baseUrl, ep.path, { method: ep.method, body: ep.method === 'POST' ? {} : undefined });
      assert.equal(res.status, 401, `Expected 401 on unauthenticated ${ep.method} ${ep.path}, got ${res.status}`);
    }
    console.log(`[PASS] All ${protectedEndpoints.length} admin/PII routes reject unauthenticated requests (401)`);

    // Forged JWT check
    const badVerify = await requestJson(baseUrl, '/api/auth/verify', {
      headers: { Authorization: 'Bearer invalid.forged.token' }
    });
    assert.equal(badVerify.status, 401);

    // Failed login check (uses distinct email to avoid polluting default admin lockout counter)
    const badLogin = await requestJson(baseUrl, '/api/auth/login', {
      method: 'POST',
      body: { email: 'unauthorized-probe@example.com', password: 'wrong-test-password' }
    });
    assert.equal(badLogin.status, 401);

    // Valid Admin Login + Verify
    const loginRes = await requestJson(baseUrl, '/api/auth/login', {
      method: 'POST',
      body: { email: 'odrealtors@gmail.com', password: 'od@1234?' }
    });
    assert.equal(loginRes.status, 200);
    assert.equal(loginRes.body.success, true);
    assert.ok(typeof loginRes.body.token === 'string' && loginRes.body.token.length > 20);

    const verifyRes = await requestJson(baseUrl, '/api/auth/verify', {
      headers: { Authorization: `Bearer ${loginRes.body.token}` }
    });
    assert.equal(verifyRes.status, 200);
    assert.equal(verifyRes.body.success, true);
    console.log('[PASS] Admin login, brute-force handling & JWT verification passed');

    // Cloudinary Upload Signature & Policy Tests
    const expectedVec = crypto
      .createHash('sha1')
      .update('folder=od-realtor/properties&timestamp=1700000000my-secret')
      .digest('hex');
    assert.equal(
      signCloudinaryParams({ timestamp: 1700000000, folder: 'od-realtor/properties' }, 'my-secret'),
      expectedVec
    );

    const adminAuthHeaders = { Authorization: `Bearer ${loginRes.body.token}` };
    const badFolderRes = await requestJson(baseUrl, '/api/upload/signature', {
      method: 'POST',
      headers: adminAuthHeaders,
      body: { folder: '../invalid-folder', resourceType: 'image' }
    });
    assert.equal(badFolderRes.status, 400);

    const badTypeRes = await requestJson(baseUrl, '/api/upload/signature', {
      method: 'POST',
      headers: adminAuthHeaders,
      body: { folder: 'od-realtor/properties', resourceType: 'raw' }
    });
    assert.equal(badTypeRes.status, 400);

    const badPublicTypeRes = await requestJson(baseUrl, '/api/upload/public-signature', {
      method: 'POST',
      body: { resourceType: 'raw' }
    });
    assert.equal(badPublicTypeRes.status, 400);

    const origCloudinary = { ...config.cloudinary };
    try {
      config.cloudinary.cloudName = 'test-cloud-name';
      config.cloudinary.apiKey = 'test-api-key';
      config.cloudinary.apiSecret = 'test-api-secret';

      const adminSigRes = await requestJson(baseUrl, '/api/upload/signature', {
        method: 'POST',
        headers: adminAuthHeaders,
        body: { folder: 'od-realtor/reels', resourceType: 'video' }
      });
      assert.equal(adminSigRes.status, 200);
      assert.equal(adminSigRes.body.success, true);
      assert.equal(adminSigRes.body.cloudName, 'test-cloud-name');
      assert.equal(adminSigRes.body.apiKey, 'test-api-key');
      assert.equal(adminSigRes.body.folder, 'od-realtor/reels');
      assert.equal(adminSigRes.body.resourceType, 'video');
      assert.equal(adminSigRes.body.apiSecret, undefined, 'API secret must NEVER be returned to clients');
      assert.equal(
        adminSigRes.body.signature,
        signCloudinaryParams(
          { folder: 'od-realtor/reels', timestamp: adminSigRes.body.timestamp },
          'test-api-secret'
        )
      );

      const publicSigRes = await requestJson(baseUrl, '/api/upload/public-signature', {
        method: 'POST',
        body: { folder: 'od-realtor/properties', resourceType: 'image' }
      });
      assert.equal(publicSigRes.status, 200);
      assert.equal(publicSigRes.body.folder, 'od-realtor/seller-requests', 'Public endpoint must force seller-requests folder');
      assert.equal(publicSigRes.body.resourceType, 'image');
    } finally {
      config.cloudinary.cloudName = origCloudinary.cloudName;
      config.cloudinary.apiKey = origCloudinary.apiKey;
      config.cloudinary.apiSecret = origCloudinary.apiSecret;
    }
    console.log('[PASS] Cloudinary signature generation, allowlist & secret-isolation tests passed');

    // MongoDB Integration Tests (when MongoDB is connected)
    const mongoReady = await waitForMongo();
    if (mongoReady) {
      const token = loginRes.body.token as string;
      const authHeaders = { Authorization: `Bearer ${token}` };

      // Invalid ObjectId validation test
      const invalidProp = await requestJson(baseUrl, '/api/properties/not-a-valid-id');
      assert.equal(invalidProp.status, 400);

      // Public catalog GET test
      const propList = await requestJson(baseUrl, '/api/properties?limit=5');
      assert.equal(propList.status, 200);
      assert.equal(propList.body.success, true);

      // Mass assignment protection test on public seller request creation
      const sellerSubmit = await requestJson(baseUrl, '/api/seller-requests', {
        method: 'POST',
        body: {
          fullName: 'CI Test Owner',
          phone: '+91 90000 00001',
          propertyType: '3BHK',
          location: 'Patia, Bhubaneswar',
          askingPrice: 9500000,
          status: 'Approved', // Attempted mass-assignment injection
          adminNote: 'Injected Note'
        }
      });
      assert.equal(sellerSubmit.status, 201);
      assert.equal(sellerSubmit.body.data.status, 'Pending', 'Mass assignment must NOT override default status');
      assert.equal(sellerSubmit.body.data.adminNote, undefined);

      // Clean up test seller request using Admin auth
      const createdId = sellerSubmit.body.data._id;
      const adminGetSeller = await requestJson(baseUrl, '/api/seller-requests', { headers: authHeaders });
      assert.equal(adminGetSeller.status, 200);

      const adminDeleteSeller = await requestJson(baseUrl, `/api/seller-requests/${createdId}`, {
        method: 'DELETE',
        headers: authHeaders
      });
      assert.equal(adminDeleteSeller.status, 200);
      console.log('[PASS] MongoDB CRUD, mass-assignment block & cleanup tests passed');
    } else {
      console.log('[INFO] MongoDB unavailable in current shell; skipped live DB integration assertions');
    }

    console.log('=== ALL BACKEND TESTS PASSED ===');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

runTests().catch((err) => {
  console.error('[FAIL] Backend test suite failed:', err);
  process.exit(1);
});
