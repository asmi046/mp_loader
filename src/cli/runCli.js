const { parseArguments, getHelpText } = require('./arguments');
const { loadConfig } = require('../config/loadConfig');
const { resolveRunOptions } = require('../config/resolveRunOptions');
const { promptUser } = require('./promptUser');
const { createLogger } = require('../utils/logger');
const { runExporter } = require('../app/runExporter');

async function runCli() {
    const cliArgs = parseArguments(process.argv);

    if (cliArgs.help) {
        process.stdout.write(`${getHelpText()}\n`);
        return;
    }

    const config = loadConfig(process.env);
    const logger = createLogger();
    const answers = await promptUser(cliArgs);
    const runOptions = resolveRunOptions({
        cliArgs,
        answers,
        config,
    });

    const result = await runExporter(runOptions, { logger });

    logger.info('CLI finished', result);
}

module.exports = {
    runCli,
};