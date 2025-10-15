const fs = require('fs/promises');
const path = require('path');

async function readData(fileName) {
    let users = await fs.readFile(path.join(process.cwd(), 'db', fileName), 'utf-8');
    return JSON.parse(users);
};

module.exports = readData;