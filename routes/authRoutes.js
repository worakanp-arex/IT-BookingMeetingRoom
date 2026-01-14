const express = require('express');
const router = express.Router();
const { register, login ,logout ,getLoginPage ,getRegisterPage } = require('../controller/authController');

router.get('/register', getRegisterPage);
router.post('/register', register);

router.post('/login', login);
router.get('/logout', logout);
router.get('/login', getLoginPage);

module.exports = router;