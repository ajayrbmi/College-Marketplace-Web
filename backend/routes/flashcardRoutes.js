const express = require('express');
const router = express.Router();
const { getFlashcards, createFlashcard } = require('../controllers/flashcardController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/')
    .get(getFlashcards)
    .post(protect, admin, createFlashcard);

module.exports = router;
