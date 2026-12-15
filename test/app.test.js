import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

// Only invalid requests are tested; a real database is never used.
process.env.DATABASE_URL = 'postgresql://unused:unused@127.0.0.1:1/unused';
const { createApp } = await import('../src/app.js');
const { prisma } = await import('../src/db.js');
const server = createApp({ clientUrl: 'http://localhost:3000' }).listen(0, '127.0.0.1');
await once(server, 'listening');
const baseUrl = `http://127.0.0.1:${server.address().port}`;
after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  await prisma.$disconnect();
});

test('health and configured CORS origin work without database access', async () => {
  const response = await fetch(`${baseUrl}/api/health`, {
    headers: { Origin: 'http://localhost:3000' },
  });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:3000');
  assert.equal(response.headers.get('x-powered-by'), null);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('all paginated routes reject repeated query parameters before querying the database', async () => {
  for (const route of ['services', 'doctors', 'reviews']) {
    for (const field of ['limit', 'page']) {
      const response = await fetch(`${baseUrl}/api/${route}?${field}=2&${field}=3`);
      assert.equal(response.status, 400);
      assert.equal(typeof (await response.json()).error, 'string');
    }
  }
});

test('unknown routes and malformed JSON retain JSON error responses', async () => {
  const missing = await fetch(`${baseUrl}/api/missing`);
  assert.equal(missing.status, 404);
  assert.equal(typeof (await missing.json()).error, 'string');
  const invalid = await fetch(`${baseUrl}/api/health`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{',
  });
  assert.equal(invalid.status, 400);
  assert.equal(typeof (await invalid.json()).error, 'string');
});

test('reviews reject unknown or repeated placement before querying the database', async () => {
  for (const query of ['placement=footer', 'placement=HOME', 'placement=home&placement=services']) {
    const response = await fetch(`${baseUrl}/api/reviews?${query}`);
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).error, 'string');
  }
});
