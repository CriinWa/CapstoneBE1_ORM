import prisma from '../common/prisma/connect.prisma.js';
import { BadRequestError, UnauthorizedError } from '../common/app_err/error.js';
import { hashPassword, comparePassword } from '../common/helper/function.helper.js';
import tokenService from './token.service.js';

const authService = {
  register: async function (email, password, fullName, age) {
    const existUser = await prisma.user.findUnique({ where: { email } });
    if (existUser) {
      throw new BadRequestError('Email đã tồn tại');
    }
    
    const hashedPassword = await hashPassword(password);
    const newUser = await prisma.user.create({
      data: { email, password: hashedPassword, fullName, age },
    });
    
    const token = tokenService.generateAccessToken({ userId: newUser.id, email: newUser.email });
    return { user: { id: newUser.id, email: newUser.email, fullName: newUser.fullName, age: newUser.age }, token };
  },

  login: async function (email, password) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedError('Email hoặc mật khẩu không đúng');
    }
    
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedError('Email hoặc mật khẩu không đúng');
    }
    
    const token = tokenService.generateAccessToken({ userId: user.id, email: user.email });
    return { user: { id: user.id, email: user.email, fullName: user.fullName, age: user.age }, token };
  }
};

export default authService;
