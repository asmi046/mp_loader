function parseArguments(argv) {
    const args = argv.slice(2);
    const parsed = {
        marketplace: null,
        query: null,
        dryRun: false,
        help: false,
    };

    for (let index = 0; index < args.length; index += 1) {
        const token = args[index];

        if (token === '--dry-run') {
            parsed.dryRun = true;
            continue;
        }

        if (token === '--help' || token === '-h') {
            parsed.help = true;
            continue;
        }

        if (token === '--marketplace' || token === '-m') {
            parsed.marketplace = args[index + 1] || null;
            index += 1;
            continue;
        }

        if (token === '--query' || token === '-q') {
            parsed.query = args[index + 1] || null;
            index += 1;
        }
    }

    return parsed;
}

function getHelpText() {
    return [
        'Marketplace PDF exporter',
        '',
        'Usage:',
        '  node index.js [--marketplace <id>] [--query <text>] [--dry-run]',
        '',
        'Options:',
        '  --marketplace, -m   Marketplace id: wildberries | ozon',
        '  --query, -q         Search query to execute',
        '  --dry-run           Validate config and directories without opening a browser',
        '  --help, -h          Show this message',
    ].join('\n');
}

module.exports = {
    getHelpText,
    parseArguments,
};