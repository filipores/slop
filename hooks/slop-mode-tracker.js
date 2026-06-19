#!/usr/bin/env node
// slop — UserPromptSubmit hook to track active mode

const { getDefaultMode, parseSlopCommand } = require('../lib/slop-config');
const { writeHookOutput } = require('./slop-runtime');

function commandArgs(prompt) {
  const parts = prompt.trim().toLowerCase().split(/\s+/);
  const command = (parts[0] || '').replace(/^[@$]/, '/');
  if (command !== '/slop' && command !== '/slop:slop') return null;
  return parts.slice(1).join(' ');
}

let input = '';
process.stdin.on('data', chunk => { input += chunk; });
process.stdin.on('end', () => {
  let prompt = '';
  try {
    prompt = String(JSON.parse(input.replace(/^\uFEFF/, '')).prompt || '').trim();
  } catch (_e) {
    return;
  }

  const args = commandArgs(prompt);
  if (args !== null) {
    const parsed = args ? parseSlopCommand(args) : parseSlopCommand('', getDefaultMode());
    if (parsed.type === 'set-mode') {
      writeHookOutput('UserPromptSubmit', parsed.mode, `SLOP MODE ${parsed.mode.toUpperCase()}`);
    }
    return;
  }

  if (/\b(stop slop|normal mode)\b/i.test(prompt)) {
    writeHookOutput('UserPromptSubmit', 'off', 'SLOP MODE OFF');
  }
});
