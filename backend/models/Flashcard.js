const mongoose = require('mongoose');

const flashcardSchema = new mongoose.Schema({
    category: {
        type: String,
        required: true
    },
    frontText: {
        type: String,
        required: true
    },
    backText: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

const Flashcard = mongoose.model('Flashcard', flashcardSchema);
module.exports = Flashcard;
