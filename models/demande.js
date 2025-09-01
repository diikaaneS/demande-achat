
const mongoose = require('mongoose');
const produitSchema = require('./produit');

const demandeSchema = new mongoose.Schema({
  serviceDemandeur: { type: String, required: true, trim: true },
  dateDemande: { type: Date, required: true },
  nomDemandeur: { type: String, required: true, trim: true },
  echeance: { type: Date, required: true },
  projetObjet: { type: String, required: true, trim: true },
  niveauUrgence: { type: String, enum: ['faible', 'moyen', 'important'], required: true },
  produits: { type: [produitSchema], required: true },
  montantTotal: { type: Number, required: true, min: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Demande', demandeSchema);
