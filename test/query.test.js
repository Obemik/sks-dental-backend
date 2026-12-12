import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePagination, parseFlag, parseSlug } from '../src/utils/query.js';

test('pagination keeps defaults and supported boundary values', () => {
  assert.deepEqual(parsePagination({}), { limit: 20, page: 1, take: 20, skip: 0 });
  assert.deepEqual(parsePagination({ limit: '50', page: '10000' }), {
    limit: 50, page: 10000, take: 50, skip: 499950,
  });
});

test('pagination rejects repeated parameters and malformed values with HTTP 400', () => {
  for (const field of ['limit', 'page']) {
    for (const value of [['2'], ['2', '3'], {}, '', '0', '-1', '1.5', '1e2', 'Infinity']) {
      assert.throws(() => parsePagination({ [field]: value }), { status: 400 });
    }
  }
  assert.throws(() => parsePagination({ limit: '51' }), { status: 400 });
  assert.throws(() => parsePagination({ page: '10001' }), { status: 400 });
});

test('flags and slugs preserve supported filters and reject arrays', () => {
  assert.equal(parseFlag(undefined, 'popular'), undefined);
  assert.equal(parseFlag('true', 'popular'), true);
  assert.equal(parseFlag('false', 'popular'), false);
  assert.equal(parseSlug('dental-care', 'category'), 'dental-care');
  assert.equal(parseSlug(undefined, 'category'), undefined);
  assert.throws(() => parseFlag(['true'], 'popular'), { status: 400 });
  assert.throws(() => parseSlug(['dental-care'], 'category'), { status: 400 });
});
