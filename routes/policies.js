const express = require('express');
const router = express.Router();
const {getPolicies,createPolicy,deletePolicy,updatePolicy,getAllPolicis} = require('../controller/PolicisCont');

router.get('/', getPolicies);
router.post('/', createPolicy);
router.post('/delete/:id',deletePolicy);
router.post('/update/:id',updatePolicy);
router.get('/all',getAllPolicis);

module.exports = router;