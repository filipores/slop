#!/usr/bin/env node
// slop — Claude/Codex SessionStart activation hook

const { getDefaultMode } = require('../lib/slop-config');
const { getSlopInstructions } = require('../lib/slop-instructions');
const { writeHookOutput } = require('./slop-runtime');

const mode = getDefaultMode();

if (mode === 'off') {
  writeHookOutput('SessionStart', 'off');
  process.exit(0);
}

writeHookOutput('SessionStart', 'on', getSlopInstructions());
