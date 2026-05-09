const path = require('node:path');

const { hasMarketplace } = require('../marketplaces/registry');

function resolveRunOptions(input) {
    const { cliArgs, answers, config } = input;
    const marketplace = answers.marketplace || cliArgs.marketplace;
    const query = answers.query || cliArgs.query;

    if (!marketplace) {
        throw new Error('Marketplace is required.');
    }

    if (!hasMarketplace(marketplace)) {
        throw new Error(`Unsupported marketplace: ${marketplace}`);
    }

    if (!query) {
        throw new Error('Query is required.');
    }

    return {
        marketplace,
        query,
        dryRun: Boolean(cliArgs.dryRun),
        browser: {
            headless: config.headless,
            locale: config.browserLocale,
            navigationTimeoutMs: config.navigationTimeoutMs,
            actionTimeoutMs: config.actionTimeoutMs,
        },
        paths: {
            projectRoot: config.projectRoot,
            outputDir: path.join(config.projectRoot, config.outputDir),
            reportsDir: path.join(config.projectRoot, config.reportsDir),
        },
    };
}

module.exports = {
    resolveRunOptions,
};