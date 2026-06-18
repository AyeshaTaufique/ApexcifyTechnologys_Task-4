const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAll, update } = require('../controllers/attendanceController');

router.get('/', auth, getAll);
router.put('/', auth, update);

module.exports = router;