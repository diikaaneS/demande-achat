
/**
 * Contrôleur CRUD pour la ressource Product
 * @module controllers/product
 *
 * Exemple d'objet Product attendu :
 * {
 *   name: "Ordinateur portable",
 *   price: 1200,
 *   stock: 10,
 *   tags: ["informatique", "portable"]
 * }
 */

const Product = require('../models/produit');
const { sendSuccess, sendError } = require('../utils/response');


/**
 * Crée un nouveau produit
 * @function createProduct
 * @param {Request} req - Requête Express (body: Product)
 * @param {Response} res - Réponse Express
 * @param {Function} next - Middleware suivant
 */
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body); // Création du produit
    sendSuccess(res, 'Produit créé', product, 201);
  } catch (err) {
    next(err);
  }
};


/**
 * Récupère la liste des produits (avec pagination, tri, filtre)
 * @function getProducts
 * @param {Request} req - Requête Express (query: page, limit, sort, name, tags)
 * @param {Response} res - Réponse Express
 * @param {Function} next - Middleware suivant
 */
exports.getProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = 'createdAt', ...filters } = req.query;
    const query = {};
    if (filters.name) query.name = new RegExp(filters.name, 'i'); // Filtre par nom
    if (filters.tags) query.tags = { $in: filters.tags.split(',') }; // Filtre par tags
    const products = await Product.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Product.countDocuments(query);
    sendSuccess(res, 'Liste produits', products, 200, { page, limit, total });
  } catch (err) {
    next(err);
  }
};


/**
 * Récupère un produit par son identifiant
 * @function getProduct
 * @param {Request} req - Requête Express (params: id)
 * @param {Response} res - Réponse Express
 * @param {Function} next - Middleware suivant
 */
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return sendError(res, 'Produit non trouvé', 404);
    sendSuccess(res, 'Produit trouvé', product);
  } catch (err) {
    next(err);
  }
};


/**
 * Met à jour un produit existant
 * @function updateProduct
 * @param {Request} req - Requête Express (params: id, body: Product)
 * @param {Response} res - Réponse Express
 * @param {Function} next - Middleware suivant
 */
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return sendError(res, 'Produit non trouvé', 404);
    sendSuccess(res, 'Produit mis à jour', product);
  } catch (err) {
    next(err);
  }
};


/**
 * Supprime un produit par son identifiant
 * @function deleteProduct
 * @param {Request} req - Requête Express (params: id)
 * @param {Response} res - Réponse Express
 * @param {Function} next - Middleware suivant
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return sendError(res, 'Produit non trouvé', 404);
    sendSuccess(res, 'Produit supprimé', product);
  } catch (err) {
    next(err);
  }
};
