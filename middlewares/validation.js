const Joi = require('joi');
const { sendError } = require('../utils/response');

const productSchema = Joi.object({
  name: Joi.string().required(),
  price: Joi.number().min(0).required(),
  stock: Joi.number().integer().min(0).required(),
  tags: Joi.array().items(Joi.string()),
});

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

exports.validateProduct = (req, res, next) => {
  const { error } = productSchema.validate(req.body);
  if (error) return sendError(res, error.details[0].message, 400);
  next();
};

exports.validateRegister = (req, res, next) => {
  const { error } = registerSchema.validate(req.body);
  if (error) return sendError(res, error.details[0].message, 400);
  next();
};

exports.validateLogin = (req, res, next) => {
  const { error } = loginSchema.validate(req.body);
  if (error) return sendError(res, error.details[0].message, 400);
  next();
};

exports.validateId = (req, res, next) => {
  if (!/^[a-fA-F0-9]{24}$/.test(req.params.id)) return sendError(res, 'ID invalide', 400);
  next();
};
