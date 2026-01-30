import prisma from '../common/prisma/connect.prisma.js';
import { NotFoundError, ForbiddenError, BadRequestError } from '../common/app_err/error.js';

const getAllImages = async (page, limit) => {
  const skip = (page - 1) * limit;
  const [images, total] = await Promise.all([
    prisma.image.findMany({ skip, take: limit, include: { creator: { select: { id: true, fullName: true, email: true } } } }),
    prisma.image.count(),
  ]);
  return { images, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
};

const searchImagesByName = async (name) => {
  const images = await prisma.image.findMany({
    where: { imageName: { contains: name, mode: 'insensitive' } },
    include: { creator: { select: { id: true, fullName: true, email: true } } },
  });
  return images;
};

const getImageInfo = async (imageId) => {
  const image = await prisma.image.findUnique({
    where: { id: imageId },
    include: {
      creator: { select: { id: true, fullName: true, email: true } },
      comments: { include: { user: { select: { id: true, fullName: true } } } },
      saves: { include: { user: { select: { id: true, fullName: true } } } },
    },
  });
  if (!image) throw new NotFoundError('Không tìm thấy hình ảnh');
  return image;
};

const getImageComments = async (imageId) => {
  const image = await prisma.image.findUnique({ where: { id: imageId } });
  if (!image) throw new NotFoundError('Không tìm thấy hình ảnh');
  
  const comments = await prisma.comment.findMany({
    where: { imageId },
    include: { user: { select: { id: true, fullName: true, email: true } } },
    orderBy: { createdAt: 'desc' },
  });
  return comments;
};

const checkImageSaved = async (imageId, userId) => {
  const image = await prisma.image.findUnique({ where: { id: imageId } });
  if (!image) throw new NotFoundError('Không tìm thấy hình ảnh');
  
  const saved = await prisma.save.findUnique({ where: { userId_imageId: { userId, imageId } } });
  return !!saved;
};

const createComment = async (imageId, userId, content) => {
  if (!content || content.trim() === '') {
    throw new BadRequestError('Nội dung bình luận không được để trống');
  }
  
  const image = await prisma.image.findUnique({ where: { id: imageId } });
  if (!image) throw new NotFoundError('Không tìm thấy hình ảnh');
  
  const comment = await prisma.comment.create({
    data: { userId, imageId, content },
    include: { user: { select: { id: true, fullName: true, email: true } } },
  });
  return comment;
};

const uploadImage = async (userId, imageName, description, imageUrl) => {
  if (!imageName || imageName.trim() === '') {
    throw new BadRequestError('Tên hình ảnh không được để trống');
  }
  
  const image = await prisma.image.create({
    data: { userId, imageName, description, imageUrl },
    include: { creator: { select: { id: true, fullName: true, email: true } } },
  });
  return image;
};

const deleteImage = async (imageId, userId) => {
  const image = await prisma.image.findUnique({ where: { id: imageId } });
  if (!image) throw new NotFoundError('Không tìm thấy hình ảnh');
  
  if (image.userId !== userId) {
    throw new ForbiddenError('Bạn không có quyền xóa ảnh này');
  }
  
  await prisma.image.delete({ where: { id: imageId } });
};

const saveImage = async (imageId, userId) => {
  const image = await prisma.image.findUnique({ where: { id: imageId } });
  if (!image) throw new NotFoundError('Không tìm thấy hình ảnh');
  
  const existingSave = await prisma.save.findUnique({
    where: { userId_imageId: { userId, imageId } }
  });
  
  if (existingSave) {
    throw new BadRequestError('Bạn đã lưu ảnh này rồi');
  }
  
  const save = await prisma.save.create({
    data: { userId, imageId },
    include: {
      image: {
        include: { creator: { select: { id: true, fullName: true, email: true } } }
      }
    }
  });
  return save;
};

const unsaveImage = async (imageId, userId) => {
  const image = await prisma.image.findUnique({ where: { id: imageId } });
  if (!image) throw new NotFoundError('Không tìm thấy hình ảnh');
  
  const existingSave = await prisma.save.findUnique({
    where: { userId_imageId: { userId, imageId } }
  });
  
  if (!existingSave) {
    throw new BadRequestError('Bạn chưa lưu ảnh này');
  }
  
  await prisma.save.delete({
    where: { userId_imageId: { userId, imageId } }
  });
};

const imageService = {
  getAllImages,
  searchImagesByName,
  getImageInfo,
  getImageComments,
  checkImageSaved,
  createComment,
  uploadImage,
  deleteImage,
  saveImage,
  unsaveImage
};

export default imageService;
