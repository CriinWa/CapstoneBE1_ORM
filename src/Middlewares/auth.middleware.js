import { verifyToken } from '../common/helper/function.helper.js';
import { UnauthorizedError } from '../common/app_err/error.js';

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      throw new UnauthorizedError('Token không được cung cấp');
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      throw new UnauthorizedError('Format token không hợp lệ. Sử dụng: Bearer <token>');
    }

    const token = parts[1];
    const decoded = verifyToken(token);
    
    req.user = {
      id: decoded.id,
      email: decoded.email
    };
    
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      next(new UnauthorizedError('Token không hợp lệ'));
    } else if (error.name === 'TokenExpiredError') {
      next(new UnauthorizedError('Token đã hết hạn'));
    } else {
      next(error);
    }
  }
};

export default authMiddleware;
