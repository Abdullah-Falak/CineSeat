const express = require('express');
const bookingController = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.post('/quote', bookingController.quote);
router.get('/mine', bookingController.getMine);
router.post('/', bookingController.createBooking);
router.patch('/:id/cancel', bookingController.cancel);

module.exports = router;
