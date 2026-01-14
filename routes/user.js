var express = require('express');
var router = express.Router();
const { registerUser, getAllUsers } = require('../controller/UserCont');

router.get('/', getAllUsers);
router.post('/register', registerUser);

module.exports = router;