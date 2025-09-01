const mongoose = require('mongoose');

const produitSchema = new mongoose.Schema({
  designation: { type: String, required: true, trim: true },
  fournisseur: { type: String, required: true, trim: true },
  quantite: { type: Number, required: true, min: 1 },
  prixUnitaire: { type: Number, required: true, min: 0 },
  montantTotal: { type: Number, required: true, min: 0 },
  commentaire: { type: String, trim: true },
}, { _id: false });

module.exports = produitSchema;

