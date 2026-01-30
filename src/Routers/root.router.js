import express from 'express';
import authRouter from './auth.router.js';
import imageRouter from './image.router.js';
import userRouter from './user.router.js';

const rootRouter = express.Router();

rootRouter.use('/auth', authRouter);
rootRouter.use('/', imageRouter);
rootRouter.use('/', userRouter);

export default rootRouter;
