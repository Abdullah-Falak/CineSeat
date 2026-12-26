const express = require('express');
const movieController = require('../controllers/movieController');

const router = express.Router();

router.get('/cinemas', movieController.getCinemas);
router.get('/cities', movieController.getCities);
router.get('/screenings/:id', movieController.getScreening);

module.exports = router;
