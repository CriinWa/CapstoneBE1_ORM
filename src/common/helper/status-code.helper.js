const statusCode = {
  success: (res, message, data = null, statusCode = 200) => {
    return res.status(statusCode).json({
      statusCode,
      message,
      content: data,
      date: new Date()
    });
  },
  
  error: (res, message, statusCode = 500) => {
    return res.status(statusCode).json({
      statusCode,
      message,
      content: null,
      date: new Date()
    });
  },
  
  created: (res, message, data) => {
    return res.status(201).json({
      statusCode: 201,
      message,
      content: data,
      date: new Date()
    });
  },

  badRequest: (res, message) => {
    return res.status(400).json({
      statusCode: 400,
      message,
      content: null,
      date: new Date()
    });
  }
};

export default statusCode;
