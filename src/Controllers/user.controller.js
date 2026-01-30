import userService from '../Services/user.service.js';
import statusCode from '../common/helper/status-code.helper.js';

const userController = {
  getUserInfo: async function (req, res, next) {
    try {
      const { id } = req.params;
      const result = await userService.getUserInfo(Number(id));
      statusCode.success(res, 'Lấy thông tin người dùng thành công', result);
    } catch (error) {
      next(error);
    }
  },

  getSavedImages: async function (req, res, next) {
    try {
      const { id } = req.params;
      const result = await userService.getSavedImages(Number(id));
      statusCode.success(res, 'Lấy danh sách ảnh đã lưu thành công', result);
    } catch (error) {
      next(error);
    }
  },

  getCreatedImages: async function (req, res, next) {
    try {
      const { id } = req.params;
      const result = await userService.getCreatedImages(Number(id));
      statusCode.success(res, 'Lấy danh sách ảnh đã tạo thành công', result);
    } catch (error) {
      next(error);
    }
  },

  updateUserInfo: async function (req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;
      const { fullName, age } = req.body;
      const result = await userService.updateUserInfo(Number(id), userId, fullName, age);
      statusCode.success(res, 'Cập nhật thông tin thành công', result);
    } catch (error) {
      next(error);
    }
  }
};

export default userController;
