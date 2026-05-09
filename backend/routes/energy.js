const express = require('express');
const { getEnergy, exportEnergyCsv } = require('../controllers/energyController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, getEnergy);
router.get('/export', authMiddleware, exportEnergyCsv);

module.exports = router;
