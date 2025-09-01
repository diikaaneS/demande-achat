const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendSuccess, sendError } = require('../utils/response');

exports.register = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return sendError(res, 'Email déjà utilisé', 400);
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash });
    sendSuccess(res, 'Inscription réussie', { id: user._id, email: user.email });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return sendError(res, 'Email ou mot de passe invalide', 401);
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return sendError(res, 'Email ou mot de passe invalide', 401);
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    sendSuccess(res, 'Connexion réussie', { token });
  } catch (err) {
    next(err);
  }
};

exports.me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return sendError(res, 'Utilisateur non trouvé', 404);
    sendSuccess(res, 'Profil utilisateur', user);
  } catch (err) {
    next(err);
  }
};
