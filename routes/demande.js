

/**
 * Routes CRUD pour la ressource Demande
 * @module routes/demande
 *
 * Exemple d'objet Demande attendu :
 * {
 *   serviceDemandeur: "Informatique",
 *   dateDemande: "2025-08-19T00:00:00.000Z",
 *   nomDemandeur: "Jean Dupont",
 *   echeance: "2025-08-25T00:00:00.000Z",
 *   projetObjet: "Achat de matériel",
 *   niveauUrgence: "moyen", // 'faible' | 'moyen' | 'important'
 *   produits: [
 *     {
 *       designation: "Ordinateur portable",
 *       fournisseur: "Dell",
 *       quantite: 2,
 *       prixUnitaire: 1200,
 *       montantTotal: 2400,
 *       commentaire: "Pour les nouveaux arrivants"
 *     }
 *   ],
 *   montantTotal: 2400
 * }
 */

const express = require('express');
const router = express.Router();
const Demande = require('../models/demande');


/**
 * GET /demandes
 * Récupère la liste de toutes les demandes
 * @route GET /demandes
 * @returns {Array<Demande>} 200 - Liste des demandes
 */
router.get('/', async (req, res) => {
  try {
    // Recherche toutes les demandes en base
    const demandes = await Demande.find();
    res.json(demandes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/**
 * POST /demandes
 * Crée une nouvelle demande
 * @route POST /demandes
 * @body {Demande} - Données de la demande à créer
 * @returns {Demande} 201 - Demande créée
 */
router.post('/', async (req, res) => {
  try {
    // Création d'une nouvelle demande à partir du body
    const demande = await Demande.create(req.body);
    res.status(201).json(demande);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


/**
 * GET /demandes/:id
 * Récupère une demande par son identifiant
 * @route GET /demandes/:id
 * @param {string} id - Identifiant MongoDB de la demande
 * @returns {Demande} 200 - Demande trouvée
 */
router.get('/:id', async (req, res) => {
  try {
    // Recherche une demande par son id
    const demande = await Demande.findById(req.params.id);
    if (!demande) return res.status(404).json({ error: 'Demande non trouvée' });
    res.json(demande);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/**
 * PUT /demandes/:id
 * Met à jour une demande existante
 * @route PUT /demandes/:id
 * @param {string} id - Identifiant MongoDB de la demande
 * @body {Demande} - Données à mettre à jour
 * @returns {Demande} 200 - Demande mise à jour
 */
router.put('/:id', async (req, res) => {
  try {
    // Met à jour la demande par son id
    const demande = await Demande.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!demande) return res.status(404).json({ error: 'Demande non trouvée' });
    res.json(demande);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


/**
 * DELETE /demandes/:id
 * Supprime une demande par son identifiant
 * @route DELETE /demandes/:id
 * @param {string} id - Identifiant MongoDB de la demande
 * @returns {object} 200 - Message de confirmation
 */
router.delete('/:id', async (req, res) => {
  try {
    // Supprime la demande par son id
    const demande = await Demande.findByIdAndDelete(req.params.id);
    if (!demande) return res.status(404).json({ error: 'Demande non trouvée' });
    res.json({ message: 'Demande supprimée' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
