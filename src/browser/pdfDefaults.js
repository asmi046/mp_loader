function getPdfDefaults() {
    return {
        format: 'A3',
        landscape: true,
        displayHeaderFooter: true,
        printBackground: true,
    };
}

module.exports = {
    getPdfDefaults,
};