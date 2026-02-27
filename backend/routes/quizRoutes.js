const express = require('express');
const router = express.Router();
const { getQuizzes, getQuizById, createQuiz, submitQuiz } = require('../controllers/quizController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
    .get(getQuizzes)
    .post(protect, admin, createQuiz);

router.route('/:id')
    .get(protect, getQuizById);

router.post('/:id/submit', protect, submitQuiz);

module.exports = router;
