import authService from '../Services/auth.service.js';
import statusCode from '../common/helper/status-code.helper.js';

const authController = {
  register: async function (req, res, next) {
    try {
      const { email, password, fullName, age } = req.body;
      const result = await authService.register(email, password, fullName, age);
      statusCode.created(res, 'Đăng ký thành công', result);
    } catch (error) {
      next(error);
    }
  },

  login: async function (req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      statusCode.success(res, 'Đăng nhập thành công', result);
    } catch (error) {
      next(error);
    }
  }
};

export default authController;
