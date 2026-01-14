const express = require('express');
const router = express.Router();
const BookingController = require('../controller/BookingsCont');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');


router.get('/user/me', verifyToken, BookingController.getMyBookings);

router.get('/', BookingController.getAllBookings);
router.post('/', verifyToken, BookingController.createBooking);

router.post('/:id/delete', verifyToken, BookingController.deleteBooking);
router.post('/:id/status', verifyAdmin, BookingController.updateStatus);

router.get('/user/:userId', BookingController.getUserBookings);

module.exports = router;