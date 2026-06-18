const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAll, submitExam } = require('../controllers/examController');

router.get('/', auth, getAll);
router.post('/:examId/submit', auth, submitExam);

module.exports = router;