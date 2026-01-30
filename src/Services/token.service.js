import { generateToken } from '../common/helper/function.helper.js';
import { JWT_EXPIRES_IN } from '../common/const/app.const.js';

const tokenService = {
  generateAccessToken: function (payload) {
    return generateToken(payload, JWT_EXPIRES_IN);
  }
};

export default tokenService;
