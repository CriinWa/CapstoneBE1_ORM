import express from 'express';
import userController from '../Controllers/user.controller.js';
import authMiddleware from '../Middlewares/auth.middleware.js';

const userRouter = express.Router();

userRouter.get('/users/:id', userController.getUserInfo);
userRouter.get('/users/:id/saved', userController.getSavedImages);
userRouter.get('/users/:id/created', userController.getCreatedImages);
userRouter.put('/users/:id', authMiddleware, userController.updateUserInfo);

export default userRouter;
