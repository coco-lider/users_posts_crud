const readData = require("../utils/readFile");
const writeData = require("../utils/writeFile");

const DB_PATH = 'users.json';


exports.getAllUsers = async (req, res) => {
    try {
        let users = await readData(DB_PATH);
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    };
};

exports.getIdUser = async (req, res) => {
    try {
        let { id } = req.params;
        let users = await readData(DB_PATH);
        let user = users.find(u => u.id == id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        };
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    };
};

exports.createUser = async (req, res) => {
    try {
        let users = await readData(DB_PATH);
        let user = req.body;
        if (!user.username || !user.email) {
            return res.status(409).json({ message: 'Email and username were not entered or were not sent correctly.' })
        };

        let chekc = users.some(u => (u.username == user.username || u.email == user.email));
        if (chekc) {
            return res.status(401).json({ message: 'This user and email have been used before.' })
        }
        users.push({
            id: users.length ? users.at(-1).id + 1 : 1,
            username: user.username,
            email: user.email
        });
        await writeData(DB_PATH, users)
        res.status(201).json({ message: "User create successfull" });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    };
};

exports.updateUser = async (req, res) => {
    try {
        let users = await readData(DB_PATH);
        let updateUser = req.body;
        let { id } = req.params;
        let index = users.findIndex(u => u.id == id);

        if (index === -1) {
            return res.status(404).json({ message: 'User not found' });
        };
        if (!updateUser.username || !updateUser.email) {
            return res.status(409).json({ message: 'Email and username were not entered or were not sent correctly.' })
        };
        let chekc = users.some(u =>
            (u.id != id && (u.username == updateUser.username || u.email == updateUser.email))
        );

        if (chekc) {
            return res.status(401).json({ message: 'This user and email have been used before.' })
        }
        users[index] = { ...users[index], ...updateUser };
        await writeData(DB_PATH, users);
        res.json({ message: "User update successfull" })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    };
};

exports.deleteUser = async (req, res) => {
    try {
        let { id } = req.params;
        let users = await readData(DB_PATH);
        let index = users.findIndex(u => u.id == id);
        if (index === -1) {
            return res.status(404).json({ message: 'User not found' });
        };
        users.splice(index, 1);
        await writeData(DB_PATH, users)
        res.json({ message: 'User delete successfull' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}