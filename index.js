#!/usr/bin/env node

const { runCli } = require('./src/cli/runCli');

runCli().catch((error) => {
    const message = error && error.message ? error.message : 'Unknown error';

    console.error(`[fatal] ${message}`);
    process.exitCode = 1;
});