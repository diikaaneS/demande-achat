const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/auth');
const { validateRegister, validateLogin } = require('../middlewares/validation');
const { auth } = require('../middlewares/auth');

router.post('/register', validateRegister, ctrl.register);
router.post('/login', validateLogin, ctrl.login);
router.get('/me', auth, ctrl.me);

module.exports = router;
