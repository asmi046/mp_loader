const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');

const { listMarketplaces } = require('../marketplaces/registry');

async function promptUser(initialAnswers) {
    const answers = {
        marketplace: initialAnswers.marketplace || null,
        query: initialAnswers.query || null,
    };

    if (answers.marketplace && answers.query) {
        return answers;
    }

    const rl = readline.createInterface({ input, output });

    try {
        if (!answers.marketplace) {
            const marketplaces = listMarketplaces();
            const prompt = marketplaces
                .map((marketplace, index) => `${index + 1}. ${marketplace.id} - ${marketplace.label}`)
                .join('\n');

            const marketplaceAnswer = await rl.question(`${prompt}\nChoose marketplace: `);
            answers.marketplace = normalizeMarketplaceAnswer(marketplaceAnswer, marketplaces);
        }

        if (!answers.query) {
            answers.query = (await rl.question('Enter search query: ')).trim();
        }
    } finally {
        rl.close();
    }

    return answers;
}

function normalizeMarketplaceAnswer(answer, marketplaces) {
    const normalizedAnswer = String(answer || '').trim().toLowerCase();

    if (!normalizedAnswer) {
        return null;
    }

    const byIndex = marketplaces[Number(normalizedAnswer) - 1];

    if (byIndex) {
        return byIndex.id;
    }

    const byId = marketplaces.find((marketplace) => marketplace.id === normalizedAnswer);
    return byId ? byId.id : normalizedAnswer;
}

module.exports = {
    promptUser,
};