const util = require('node:util');

function createLogger() {
    return {
        info(message, payload) {
            writeLog('info', message, payload);
        },
        warn(message, payload) {
            writeLog('warn', message, payload);
        },
        error(message, payload) {
            writeLog('error', message, payload);
        },
    };
}

function writeLog(level, message, payload) {
    const prefix = `[${level}] ${message}`;

    if (typeof payload === 'undefined') {
        console.log(prefix);
        return;
    }

    console.log(`${prefix} ${util.inspect(payload, { depth: 4, colors: false })}`);
}

module.exports = {
    createLogger,
};