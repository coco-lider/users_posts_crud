const fs = require('fs/promises');
const path = require('path');

async function wirteData(fileName, data) {
    await fs.writeFile(path.join(process.cwd(), 'db', fileName), JSON.stringify(data, null, 4));
};

module.exports = wirteData;