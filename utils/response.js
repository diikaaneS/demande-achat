exports.sendSuccess = (res, message, data = null, status = 200, meta = undefined) => {
  res.status(status).json({ success: true, message, data, meta });
};

exports.sendError = (res, message, status = 400, data = null) => {
  res.status(status).json({ success: false, message, data });
};
