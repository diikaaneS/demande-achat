const { sendError } = require('../utils/response');

exports.notFound = (req, res, next) => {
  sendError(res, 'Route non trouvée', 404);
};

exports.errorHandler = (err, req, res, next) => {
  if (process.env.NODE_ENV !== 'test') console.error(err);
  const status = err.status || 500;
  sendError(res, err.message || 'Erreur serveur', status);
};
