const express = require('express');
const { registerUser, logInUser } = require('../Controllers/User.controller');
const validateUserRegister = require('../Validators/validateUserRegister');
const validateUserLogin = require('../Validators/validateUserLogin');
const router = express.Router();

// API Routes

// Sign-up route
router.post('/signup', validateUserRegister, registerUser);

// LogIn route
router.post('/login', validateUserLogin, logInUser);

module.exports = router;