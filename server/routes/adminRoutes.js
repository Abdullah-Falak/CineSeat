const express = require('express');
const admin = require('../controllers/adminController');
const bookingController = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.use(protect, adminOnly);
router.get('/overview', admin.overview);
router.get('/movies', admin.listCollection('movies'));
router.post('/movies', admin.createMovie);
router.put('/movies/:id', admin.updateMovie);
router.delete('/movies/:id', admin.deleteMovie);
router.get('/cinemas', admin.listCollection('cinemas'));
router.post('/cinemas', admin.createCinema);
router.put('/cinemas/:id', admin.updateCinema);
router.delete('/cinemas/:id', admin.deleteCinema);
router.get('/buses', admin.listCollection('buses'));
router.post('/buses', admin.createBus);
router.delete('/buses/:id', admin.deleteBus);
router.get('/bookings', admin.listCollection('bookings'));
router.patch('/bookings/:id/cancel', bookingController.cancel);
router.get('/messages', admin.listCollection('messages'));
router.patch('/messages/:id', admin.updateMessage);
router.get('/users', admin.listCollection('users'));
router.patch('/users/:id', admin.updateUser);

module.exports = router;
