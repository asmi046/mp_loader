const { ensureRuntimeDirectories } = require('../config/runtimePaths');
const { getMarketplaceAdapter } = require('../marketplaces/registry');
const { createBrowserSession } = require('../browser/createBrowserSession');
const { getPdfDefaults } = require('../browser/pdfDefaults');

async function runExporter(runOptions, services) {
    const { logger } = services;
    const adapter = getMarketplaceAdapter(runOptions.marketplace);
    const directories = await ensureRuntimeDirectories(runOptions.paths);

    logger.info('Run context prepared', {
        marketplace: adapter.id,
        query: runOptions.query,
        dryRun: runOptions.dryRun,
        outputDir: directories.outputDir,
        reportsDir: directories.reportsDir,
    });

    if (runOptions.dryRun) {
        logger.info('Dry run complete. Browser work is intentionally skipped at stage 1.');

        return {
            status: 'dry-run',
            marketplace: adapter.id,
            query: runOptions.query,
            directories,
        };
    }

    const browserSession = await createBrowserSession(runOptions, { logger });

    try {
        const page = await browserSession.newPage();

        await page.goto(adapter.baseUrl, { waitUntil: 'domcontentloaded' });
        await page.close();

        const pdfDefaults = getPdfDefaults();

        logger.info('Playwright session ready for export stage', {
            marketplace: adapter.id,
            baseUrl: adapter.baseUrl,
            pdfDefaults,
        });

        return {
            status: 'playwright-ready',
            marketplace: adapter.id,
            query: runOptions.query,
            directories,
            browser: {
                headless: runOptions.browser.headless,
                locale: runOptions.browser.locale,
            },
            pdfDefaults,
        };
    } finally {
        await browserSession.close();
    }
}

module.exports = {
    runExporter,
};