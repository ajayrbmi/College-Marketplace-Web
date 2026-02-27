const Flashcard = require('../models/Flashcard');

// @desc    Get all flashcards
// @route   GET /api/flashcards
// @access  Public
const getFlashcards = async (req, res) => {
    try {
        const query = req.query.category ? { category: req.query.category } : {};
        const flashcards = await Flashcard.find(query);
        res.json(flashcards);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a flashcard
// @route   POST /api/flashcards
// @access  Private/Admin
const createFlashcard = async (req, res) => {
    const { category, frontText, backText } = req.body;
    try {
        const flashcard = new Flashcard({
            category,
            frontText,
            backText
        });
        const createdFlashcard = await flashcard.save();
        res.status(201).json(createdFlashcard);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getFlashcards,
    createFlashcard
};
