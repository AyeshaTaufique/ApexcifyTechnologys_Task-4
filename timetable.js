const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getByClass } = require('../controllers/timetableController');

router.get('/:className', auth, getByClass);

module.exports = router;