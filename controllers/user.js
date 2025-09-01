const User = require('../models/user');
const { sendSuccess, sendError } = require('../utils/response');

exports.getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = 'createdAt', ...filters } = req.query;
    const query = {};
    if (filters.email) query.email = new RegExp(filters.email, 'i');
    if (filters.role) query.role = filters.role;
    const users = await User.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await User.countDocuments(query);
    sendSuccess(res, 'Liste utilisateurs', users, 200, { page, limit, total });
  } catch (err) {
    next(err);
  }
};


exports.getUserByExternalId = async (req, res, next) => {
  try {
    const user = await User.findOne({ externalId: req.params.externalId });
    if (!user) return sendError(res, 'Utilisateur non trouvé', 404);
    sendSuccess(res, 'Utilisateur trouvé', user);
  } catch (err) {
    next(err);
  }
};

exports.deleteUserByExternalId = async (req, res, next) => {
  try {
    const user = await User.findOneAndDelete({ externalId: req.params.externalId });
    if (!user) return sendError(res, 'Utilisateur non trouvé', 404);
    sendSuccess(res, 'Utilisateur supprimé', user);
  } catch (err) {
    next(err);
  }
};
