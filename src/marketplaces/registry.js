const marketplaces = [
    {
        id: 'wildberries',
        label: 'Wildberries',
        baseUrl: 'https://www.wildberries.ru/',
    },
    {
        id: 'ozon',
        label: 'Ozon',
        baseUrl: 'https://www.ozon.ru/',
    },
];

function listMarketplaces() {
    return marketplaces.slice();
}

function hasMarketplace(id) {
    return marketplaces.some((marketplace) => marketplace.id === id);
}

function getMarketplaceAdapter(id) {
    const marketplace = marketplaces.find((item) => item.id === id);

    if (!marketplace) {
        throw new Error(`Marketplace adapter is not registered: ${id}`);
    }

    return marketplace;
}

module.exports = {
    getMarketplaceAdapter,
    hasMarketplace,
    listMarketplaces,
};