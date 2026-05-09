const path = require('node:path');
const dotenv = require('dotenv');

const projectRoot = path.resolve(__dirname, '..', '..');

function loadConfig(env) {
    dotenv.config({ path: path.join(projectRoot, '.env') });

    const source = env || process.env;

    return {
        projectRoot,
        headless: toBoolean(source.HEADLESS, false),
        browserLocale: source.BROWSER_LOCALE || 'ru-RU',
        outputDir: source.OUTPUT_DIR || 'output',
        reportsDir: source.REPORTS_DIR || 'reports',
        navigationTimeoutMs: toNumber(source.NAVIGATION_TIMEOUT_MS, 30000),
        actionTimeoutMs: toNumber(source.ACTION_TIMEOUT_MS, 15000),
    };
}

function toBoolean(value, defaultValue) {
    if (typeof value !== 'string') {
        return defaultValue;
    }

    if (value.toLowerCase() === 'true') {
        return true;
    }

    if (value.toLowerCase() === 'false') {
        return false;
    }

    return defaultValue;
}

function toNumber(value, defaultValue) {
    const parsed = Number(value);

    if (Number.isFinite(parsed) && parsed > 0) {
        return parsed;
    }

    return defaultValue;
}

module.exports = {
    loadConfig,
};