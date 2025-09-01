const express = require('express');
const router = express.Router();
const PDFDocument = require('pdfkit');
const Demande = require('../models/demande');

// Générer le PDF d'une demande

router.get('/:id', async (req, res) => {
  try {
    const demande = await Demande.findById(req.params.id);
    if (!demande) return res.status(404).json({ error: 'Demande non trouvée' });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="demande-${demande._id}.pdf"`);

    const doc = new PDFDocument();
    doc.pipe(res);

    doc.fontSize(18).text('Fiche de Demande d’Achat / Dépense / Service', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Service Demandeur : ${demande.serviceDemandeur}`);
    doc.text(`Date de la demande : ${demande.dateDemande.toLocaleDateString()}`);
    doc.text(`Nom du demandeur : ${demande.nomDemandeur}`);
    doc.text(`Échéance souhaitée : ${demande.echeance.toLocaleDateString()}`);
    doc.text(`Projet / Objet : ${demande.projetObjet}`);
    doc.text(`Niveau d’urgence : ${demande.niveauUrgence}`);
    doc.moveDown();
    doc.fontSize(14).text('Produits :');
    doc.moveDown(0.5);
    demande.produits.forEach((p, i) => {
      doc.fontSize(12).text(
        `${i + 1}. Désignation: ${p.designation} | Fournisseur: ${p.fournisseur} | Qté: ${p.quantite} | PU: ${p.prixUnitaire} | Total: ${p.montantTotal} | Commentaire: ${p.commentaire || ''}`
      );
    });
    doc.moveDown();
    doc.fontSize(12).text(`Montant Total : ${demande.montantTotal}`);
    doc.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
