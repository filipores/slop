import assert from 'node:assert/strict';
import test from 'node:test';
import { parseSlopCommand, resolveSessionMode } from '../index.js';

test('parse slop commands', () => {
  assert.deepEqual(parseSlopCommand(''), { type: 'set-mode', mode: 'on' });
  assert.deepEqual(parseSlopCommand('', 'off'), { type: 'set-mode', mode: 'on' });
  assert.deepEqual(parseSlopCommand('off'), { type: 'set-mode', mode: 'off' });
  assert.deepEqual(parseSlopCommand('status'), { type: 'status' });
  assert.deepEqual(parseSlopCommand('default off'), { type: 'set-default', mode: 'off' });
  assert.equal(parseSlopCommand('maybe').type, 'invalid');
});

test('resolve session mode from latest entry', () => {
  const entries = [
    { type: 'custom', customType: 'slop-mode', data: { mode: 'on' } },
    { type: 'custom', customType: 'slop-mode', data: { mode: 'off' } },
  ];
  assert.equal(resolveSessionMode(entries), 'off');
  assert.equal(resolveSessionMode([], 'on'), 'on');
});
