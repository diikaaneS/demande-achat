
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/user');
const { validateId } = require('../middlewares/validation');
const { auth, isAdmin } = require('../middlewares/auth');

// Seules routes utiles : liste des users (admin), suppression (admin), accès par externalId
router.get('/', auth, isAdmin, ctrl.getUsers);
router.get('/:externalId', auth, isAdmin, ctrl.getUserByExternalId);
router.delete('/:externalId', auth, isAdmin, ctrl.deleteUserByExternalId);

module.exports = router;
