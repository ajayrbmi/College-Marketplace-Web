const Quiz = require('../models/Quiz');
const User = require('../models/User');

// @desc    Get all quizzes
// @route   GET /api/quizzes
// @access  Public
const getQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz.find({}).select('-questions');
        res.json(quizzes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single quiz
// @route   GET /api/quizzes/:id
// @access  Private
const getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);
        if (quiz) {
            res.json(quiz);
        } else {
            res.status(404).json({ message: 'Quiz not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a quiz
// @route   POST /api/quizzes
// @access  Private/Admin
const createQuiz = async (req, res) => {
    const { title, description, timeLimit, questions } = req.body;
    try {
        const quiz = new Quiz({
            title,
            description,
            timeLimit,
            questions
        });
        const createdQuiz = await quiz.save();
        res.status(201).json(createdQuiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Submit quiz answers and calculate score
// @route   POST /api/quizzes/:id/submit
// @access  Private
const submitQuiz = async (req, res) => {
    const { answers } = req.body; // array of objects { questionId, selectedOption }

    try {
        const quiz = await Quiz.findById(req.params.id);
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        let score = 0;
        quiz.questions.forEach((q) => {
            const answer = answers.find(a => a.questionId.toString() === q._id.toString());
            if (answer && answer.selectedOption === q.correctAnswer) {
                score += 10; // 10 points per correct answer
            }
        });

        // Update user score
        const user = await User.findById(req.user._id);
        user.score += score;

        // Simple certificate generation trigger (if score higher than some threshold, let's say 50)
        // the generation logic will be called later.

        await user.save();

        res.json({ score, totalEarned: score, totalPossible: quiz.questions.length * 10 });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getQuizzes,
    getQuizById,
    createQuiz,
    submitQuiz
};
