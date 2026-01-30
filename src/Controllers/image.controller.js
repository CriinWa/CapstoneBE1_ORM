import multer from 'multer'; //thư viện xử lý upload file
import { v4 as uuidv4 } from 'uuid';
import imageService from '../Services/image.service.js';
import statusCode from '../common/helper/status-code.helper.js';

const upload = multer({
  storage: multer.diskStorage({
    destination: 'public/images',
    filename: function(req, file, cb) {
      const uniqueName = uuidv4() + '_' + file.originalname;
      cb(null, uniqueName);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Chỉ chấp nhận file ảnh'));
    }
  },
});

const imageController = {
  upload,

  getAllImages: async function (req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await imageService.getAllImages(Number(page), Number(limit));
      statusCode.success(res, 'Lấy danh sách hình ảnh thành công', result);
    } catch (error) {
      next(error);
    }
  },

  searchImagesByName: async function (req, res, next) {
    try {
      const { name } = req.params;
      const result = await imageService.searchImagesByName(name);
      statusCode.success(res, 'Tìm kiếm hình ảnh thành công', result);
    } catch (error) {
      next(error);
    }
  },

  getImageInfo: async function (req, res, next) {
    try {
      const { id } = req.params;
      const result = await imageService.getImageInfo(Number(id));
      statusCode.success(res, 'Lấy thông tin hình ảnh thành công', result);
    } catch (error) {
      next(error);
    }
  },

  getImageComments: async function (req, res, next) {
    try {
      const { id } = req.params;
      const result = await imageService.getImageComments(Number(id));
      statusCode.success(res, 'Lấy danh sách bình luận thành công', result);
    } catch (error) {
      next(error);
    }
  },

  checkImageSaved: async function (req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;
      const result = await imageService.checkImageSaved(Number(id), userId);
      statusCode.success(res, 'Kiểm tra lưu ảnh thành công', { isSaved: result });
    } catch (error) {
      next(error);
    }
  },

  createComment: async function (req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;
      const { content } = req.body;
      const result = await imageService.createComment(Number(id), userId, content);
      statusCode.created(res, 'Tạo bình luận thành công', result);
    } catch (error) {
      next(error);
    }
  },

  uploadImage: async function (req, res, next) {
    try {
      if (!req.file) {
        return statusCode.badRequest(res, 'Vui lòng chọn file ảnh');
      }
      const userId = req.user.userId;
      const { imageName, description } = req.body;
      const imageUrl = '/images/' + req.file.filename;
      const result = await imageService.uploadImage(userId, imageName, description, imageUrl);
      statusCode.created(res, 'Upload ảnh thành công', result);
    } catch (error) {
      next(error);
    }
  },

  deleteImage: async function (req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;
      await imageService.deleteImage(Number(id), userId);
      statusCode.success(res, 'Xóa ảnh thành công');
    } catch (error) {
      next(error);
    }
  },

  saveImage: async function (req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;
      const result = await imageService.saveImage(Number(id), userId);
      statusCode.created(res, 'Lưu ảnh thành công', result);
    } catch (error) {
      next(error);
    }
  },

  unsaveImage: async function (req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;
      await imageService.unsaveImage(Number(id), userId);
      statusCode.success(res, 'Bỏ lưu ảnh thành công');
    } catch (error) {
      next(error);
    }
  }
};

export default imageController;