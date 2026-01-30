import prisma from '../common/prisma/connect.prisma.js';
import { NotFoundError, ForbiddenError } from '../common/app_err/error.js';

const getUserInfo = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, fullName: true, age: true, createdAt: true },
  });
  if (!user) throw new NotFoundError('Không tìm thấy người dùng');
  return user;
};

const getSavedImages = async (userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new NotFoundError('Không tìm thấy người dùng');
  
  const savedImages = await prisma.save.findMany({
    where: { userId },
    include: {
      image: {
        include: { creator: { select: { id: true, fullName: true, email: true } } },
      },
    },
  });
  return savedImages.map(save => save.image);
};

const getCreatedImages = async (userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new NotFoundError('Không tìm thấy người dùng');
  
  const images = await prisma.image.findMany({
    where: { userId },
    include: { creator: { select: { id: true, fullName: true, email: true } } },
  });
  return images;
};

const updateUserInfo = async (userId, requestUserId, fullName, age) => {
  if (userId !== requestUserId) {
    throw new ForbiddenError('Bạn không có quyền cập nhật thông tin này');
  }
  
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new NotFoundError('Không tìm thấy người dùng');
  
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { fullName, age },
    select: { id: true, email: true, fullName: true, age: true },
  });
  return updatedUser;
};

const userService = {
  getUserInfo,
  getSavedImages,
  getCreatedImages,
  updateUserInfo
};

export default userService;
