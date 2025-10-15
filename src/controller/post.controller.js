const readData = require("../utils/readFile");
const wirteData = require("../utils/writeFile");

module.exports = {
    async GET_ALL_POSTS(req, res) {
        let posts = await readData('posts.json');
        res.json(posts);
    },

    async GET_BY_ID_POST(req, res) {
        let posts = await readData('posts.json');
        let { id } = req.params;

        let post = posts.find(u => u.id == id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        };
        res.json(post);
    },

    async CREATE_POST(req, res) {
        let posts = await readData('posts.json');
        let post = req.body;
        let { userId } = req.params;
        if (!post.title || !post.description) {
            return res.status(400).json({ success: false, message: 'Title and description required' });
        }
        userId = parseInt(userId)
        post = { id: posts.length ? posts.at(-1).id + 1 : 1, ...post, userId };
        posts.push(post);
        await wirteData('posts.json', posts);
        res.status(201).json({ success: true, message: 'Post create successfull' });
    },

    async UPDATE_POST(req, res) {
        let posts = await readData('posts.json');
        let updatePost = req.body;
        let { id } = req.params;
        if (!updatePost.title || !updatePost.description) {
            return res.status(409).json({ success: false, message: 'Title and description not provided' })
        }
        let index = posts.findIndex(u => u.id == id);
        if (index == -1) {
            return res.status(404).json({ success: false, message: "Post not found" });
        };
        posts[index] = { ...posts[index], ...updatePost };
        await wirteData('posts.json', posts);
        res.json({ success: true, message: 'Post update successfull' });
    },

    async GET_BY_USERID_POST(req, res) {
        let posts = await readData('posts.json');
        let { userId } = req.params;

        let post = posts.filter(u => u.userId == userId);
        if (post.length === 0) {
            return res.status(404).json({ message: "User id not found" });
        };
        res.json(post);
    },

    async GET_BY_USERID_ONEPOST(req, res) {
        let posts = await readData('posts.json');
        let { id } = req.params;
        let { userId } = req.params;

        let post = posts.find(u => (u.userId == userId) && (u.id == id));
        if (!post) {
            return res.status(404).json({ message: "User or post id not found" });
        };
        res.json(post);
    },

    async POST_DELETE(req, res) {
        let posts = await readData('posts.json');
        let { id } = req.params;
        let index = posts.findIndex(u => u.id == id);
        if (index == -1) {
            return res.status(404).json({ success: false, message: 'Post not found' });
        };
        posts.splice(index, 1)
        await wirteData('posts.json', posts);
        res.json({ success: true, message: 'Post delete successfull' })
    }
}