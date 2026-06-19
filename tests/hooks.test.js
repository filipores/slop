const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');

function hookEnv(extra = {}) {
  const env = { ...process.env, ...extra };
  delete env.PLUGIN_DATA;
  delete env.COPILOT_PLUGIN_DATA;
  return env;
}

function runHook(script, { input = '', env = {} } = {}) {
  return spawnSync(process.execPath, [path.join(root, script)], {
    input,
    env: hookEnv(env),
    encoding: 'utf8',
  });
}

test('session hook is quiet when slop is off', () => {
  const result = runHook('hooks/slop-activate.js', { env: { SLOP_DEFAULT_MODE: 'off' } });
  assert.equal(result.status, 0);
  assert.equal(result.stdout, '');
  assert.equal(result.stderr, '');
});

test('session hook emits instructions when slop is on', () => {
  const result = runHook('hooks/slop-activate.js', { env: { SLOP_DEFAULT_MODE: 'on' } });
  assert.equal(result.status, 0);
  assert.match(result.stdout, /^SLOP MODE ACTIVE/);
  assert.match(result.stdout, /Scan Lens/);
  assert.match(result.stdout, /fake robustness/);
});

test('prompt hook parses slop commands', () => {
  const on = runHook('hooks/slop-mode-tracker.js', {
    input: JSON.stringify({ prompt: '/slop' }),
    env: { SLOP_DEFAULT_MODE: 'off' },
  });
  assert.equal(on.status, 0);
  assert.equal(on.stdout, 'SLOP MODE ON');

  const status = runHook('hooks/slop-mode-tracker.js', {
    input: JSON.stringify({ prompt: '/slop status' }),
    env: { SLOP_DEFAULT_MODE: 'on' },
  });
  assert.equal(status.status, 0);
  assert.equal(status.stdout, '');

  const invalid = runHook('hooks/slop-mode-tracker.js', {
    input: JSON.stringify({ prompt: '/slop maybe' }),
    env: { SLOP_DEFAULT_MODE: 'on' },
  });
  assert.equal(invalid.status, 0);
  assert.equal(invalid.stdout, '');

  const configHome = fs.mkdtempSync(path.join(os.tmpdir(), 'slop-hook-'));
  fs.mkdirSync(path.join(configHome, 'slop'));
  fs.writeFileSync(path.join(configHome, 'slop', 'config.json'), '{ nope', 'utf8');
  const statusWithBadConfig = runHook('hooks/slop-mode-tracker.js', {
    input: JSON.stringify({ prompt: '/slop status' }),
    env: { XDG_CONFIG_HOME: configHome },
  });
  fs.rmSync(configHome, { recursive: true, force: true });
  assert.equal(statusWithBadConfig.status, 0);
  assert.equal(statusWithBadConfig.stdout, '');

  const off = runHook('hooks/slop-mode-tracker.js', {
    input: JSON.stringify({ prompt: 'normal mode' }),
    env: { SLOP_DEFAULT_MODE: 'on' },
  });
  assert.equal(off.status, 0);
  assert.equal(off.stdout, 'SLOP MODE OFF');
});
