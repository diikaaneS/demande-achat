const jwt = require('jsonwebtoken');
const { sendError } = require('../utils/response');

exports.auth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return sendError(res, 'Token manquant', 401);
  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return sendError(res, 'Token invalide', 401);
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') return sendError(res, 'Accès admin requis', 403);
  next();
};
