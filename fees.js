const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAll, updateStatus, create } = require('../controllers/feeController');

router.get('/', auth, getAll);
router.patch('/:id', auth, updateStatus);
router.post('/', auth, create);

module.exports = router;