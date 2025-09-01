
/**
 * Routes CRUD pour la ressource Product
 * @module routes/product
 *
 * Exemple d'objet Product attendu :
 * {
 *   name: "Ordinateur portable",
 *   price: 1200,
 *   stock: 10,
 *   tags: ["informatique", "portable"]
 * }
 */

const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/product');
const { validateProduct, validateId } = require('../middlewares/validation');
const { auth, isAdmin } = require('../middlewares/auth');

/**
 * GET /products
 * Récupère la liste des produits (avec pagination, tri, filtre)
 * @route GET /products
 * @returns {Array<Product>} 200 - Liste des produits
 */
router.get('/', ctrl.getProducts);

/**
 * GET /products/:id
 * Récupère un produit par son identifiant
 * @route GET /products/:id
 * @param {string} id - Identifiant MongoDB du produit
 * @returns {Product} 200 - Produit trouvé
 */
router.get('/:id', validateId, ctrl.getProduct);

/**
 * POST /products
 * Crée un nouveau produit (admin uniquement)
 * @route POST /products
 * @body {Product} - Données du produit à créer
 * @returns {Product} 201 - Produit créé
 */
router.post('/', auth, isAdmin, validateProduct, ctrl.createProduct);

/**
 * PUT /products/:id
 * Met à jour un produit existant (admin uniquement)
 * @route PUT /products/:id
 * @param {string} id - Identifiant MongoDB du produit
 * @body {Product} - Données à mettre à jour
 * @returns {Product} 200 - Produit mis à jour
 */
router.put('/:id', auth, isAdmin, validateId, validateProduct, ctrl.updateProduct);

/**
 * DELETE /products/:id
 * Supprime un produit (admin uniquement)
 * @route DELETE /products/:id
 * @param {string} id - Identifiant MongoDB du produit
 * @returns {object} 200 - Message de confirmation
 */
router.delete('/:id', auth, isAdmin, validateId, ctrl.deleteProduct);

module.exports = router;
