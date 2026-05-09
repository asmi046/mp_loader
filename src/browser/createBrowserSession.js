const { chromium } = require('playwright');

async function createBrowserSession(runOptions, services) {
    const { logger } = services;

    logger.info('Launching Playwright browser', {
        headless: runOptions.browser.headless,
        locale: runOptions.browser.locale,
    });

    const browser = await chromium.launch({
        headless: runOptions.browser.headless,
    });

    const context = await browser.newContext({
        locale: runOptions.browser.locale,
    });

    context.setDefaultNavigationTimeout(runOptions.browser.navigationTimeoutMs);
    context.setDefaultTimeout(runOptions.browser.actionTimeoutMs);

    return {
        async newPage() {
            return context.newPage();
        },
        async close() {
            await context.close();
            await browser.close();
        },
    };
}

module.exports = {
    createBrowserSession,
};