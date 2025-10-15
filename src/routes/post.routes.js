const { Router } = require('express');
const postController = require('../controller/post.controller');
const postRouter = Router();

postRouter.get('/', postController.GET_ALL_POSTS);
postRouter.get('/:id', postController.GET_BY_ID_POST);
postRouter.get('/userposts/:userId', postController.GET_BY_USERID_POST);
postRouter.get('/userposts/:userId/post/:id', postController.GET_BY_USERID_ONEPOST);
postRouter.post('/create/:userId', postController.CREATE_POST);
postRouter.put('/update/:id', postController.UPDATE_POST);
postRouter.delete('/delete/:id', postController.POST_DELETE);

module.exports = postRouter;