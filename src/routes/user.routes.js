let { Router } = require('express');
const { getAllUsers, getIdUser, createUser, updateUser, deleteUser } = require('../controller/users.controller');

let userRouter = Router();

userRouter.get('/', getAllUsers);
userRouter.get('/:id', getIdUser);
userRouter.post('/create', createUser);
userRouter.put('/update/:id', updateUser);
userRouter.delete('/delete/:id', deleteUser);

module.exports = userRouter;