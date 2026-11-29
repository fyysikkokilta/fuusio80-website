import assert from 'node:assert/strict'
import { test } from 'node:test'

import { versionedUrl } from './mediaUrl.ts'

test('versionedUrl adds the time of the last change', () => {
  assert.equal(
    versionedUrl('/api/media/file/a.webp', '2026-11-29T14:55:05.763Z'),
    '/api/media/file/a.webp?v=1795964105763'
  )
})

test('versionedUrl changes when the file changes', () => {
  const before = versionedUrl('/a.webp', '2026-11-29T11:32:14.000Z')
  const after = versionedUrl('/a.webp', '2026-11-29T14:55:05.763Z')
  assert.notEqual(before, after)
})

test('versionedUrl keeps an existing query string', () => {
  assert.equal(versionedUrl('/a.webp?x=1', '1970-01-01T00:00:01.000Z'), '/a.webp?x=1&v=1000')
})

test('versionedUrl leaves the URL alone without a usable date', () => {
  assert.equal(versionedUrl('/a.webp', undefined), '/a.webp')
  assert.equal(versionedUrl('/a.webp', 'not a date'), '/a.webp')
})
