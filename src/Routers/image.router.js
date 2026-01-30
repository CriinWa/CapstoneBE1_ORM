import express from 'express';
import imageController from '../Controllers/image.controller.js';
import authMiddleware from '../Middlewares/auth.middleware.js';

const imageRouter = express.Router();

imageRouter.get('/images', imageController.getAllImages);
imageRouter.get('/images/search/:name', imageController.searchImagesByName);
imageRouter.get('/images/:id', imageController.getImageInfo);
imageRouter.get('/images/:id/comments', imageController.getImageComments);
imageRouter.get('/images/:id/saved', authMiddleware, imageController.checkImageSaved);
imageRouter.post('/images/:id/comments', authMiddleware, imageController.createComment);
imageRouter.post('/images', authMiddleware, imageController.upload.single('image'), imageController.uploadImage);
imageRouter.post('/images/:id/save', authMiddleware, imageController.saveImage);
imageRouter.delete('/images/:id', authMiddleware, imageController.deleteImage);
imageRouter.delete('/images/:id/save', authMiddleware, imageController.unsaveImage);

export default imageRouter;
