const express = require('express');
const busController = require('../controllers/busController');

const router = express.Router();

router.get('/', busController.getAllBuses);
router.get('/:id', busController.getBus);

module.exports = router;
