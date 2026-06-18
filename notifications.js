const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAll, markRead, clearAll } = require('../controllers/notificationController');

router.get('/', auth, getAll);
router.patch('/:id', auth, markRead);
router.delete('/', auth, clearAll);

module.exports = router;