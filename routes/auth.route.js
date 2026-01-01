const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Import Validasi dan Helpernya
const authValidation = require('../validations/auth.validation');
const validate = require('../helpers/validateHelper');

// Pasang middleware validate() di tengah
router.post('/register', validate(authValidation.register), authController.register);
router.post('/login', validate(authValidation.login), authController.login);

module.exports = router;