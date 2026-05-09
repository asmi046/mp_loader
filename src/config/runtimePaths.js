const fs = require('node:fs/promises');

async function ensureRuntimeDirectories(paths) {
    await fs.mkdir(paths.outputDir, { recursive: true });
    await fs.mkdir(paths.reportsDir, { recursive: true });

    return {
        outputDir: paths.outputDir,
        reportsDir: paths.reportsDir,
    };
}

module.exports = {
    ensureRuntimeDirectories,
};