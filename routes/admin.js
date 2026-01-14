const express = require('express');
const router = express.Router();
const { verifyAdmin } = require('../middleware/authMiddleware');

const BookingController = require('../controller/BookingsCont');
const PolicisCont = require('../controller/PolicisCont');

const {
    getUser,
    editRolUser,
    toggleRolUser,
    deleteUser,
    roomAmin,
    dashboardAmin
} = require("../controller/adminController");

router.get('/users', verifyAdmin,getUser);
router.post('/users/role/:id', verifyAdmin, editRolUser);
router.post('/users/toggle/:id', verifyAdmin,toggleRolUser );

router.post('/users/delete/:id', verifyAdmin, deleteUser);

router.get('/rooms', verifyAdmin,roomAmin );

router.get('/bookings', verifyAdmin, BookingController.getAllBookings);
router.get('/policies', verifyAdmin, PolicisCont.getPolicies);

router.get('/', verifyAdmin,dashboardAmin );

module.exports = router;

