const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const skills = ['slop', 'slop-review', 'slop-audit', 'slop-loop', 'slop-debt', 'slop-help'];

test('all skills have valid frontmatter', () => {
  for (const skill of skills) {
    const body = fs.readFileSync(path.join(root, 'skills', skill, 'SKILL.md'), 'utf8');
    assert.match(body, /^---\nname: [a-z0-9-]+\n/);
    assert.match(body, /description:/);
  }
});

test('slop instructions include the scan lens and keep list', () => {
  const { getSlopInstructions } = require('../lib/slop-instructions');
  const text = getSlopInstructions();
  for (const phrase of [
    'unnecessary abstractions',
    'speculative options',
    'fake robustness',
    'test theater',
    'Do Not Count as Slop',
    'business-safety guards',
  ]) {
    assert.match(text, new RegExp(phrase));
  }
});
