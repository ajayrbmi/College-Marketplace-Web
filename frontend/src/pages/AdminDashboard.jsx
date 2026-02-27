import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { PlusCircle, Layers, Settings, Save, AlertCircle, FileText } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);

    // Quiz State
    const [quizTitle, setQuizTitle] = useState('');
    const [quizDesc, setQuizDesc] = useState('');
    const [timeLimit, setTimeLimit] = useState(10);
    const [questions, setQuestions] = useState([{ questionText: '', options: ['', '', '', ''], correctAnswer: '' }]);

    // Flashcard State
    const [fcCategory, setFcCategory] = useState('');
    const [fcFront, setFcFront] = useState('');
    const [fcBack, setFcBack] = useState('');

    const [message, setMessage] = useState({ text: '', type: '' });

    if (user?.role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
                <h2 className="text-2xl font-bold text-slate-800">Access Denied</h2>
                <p className="text-slate-500 mt-2">You do not have administrative privileges to view this page.</p>
            </div>
        );
    }

    const showMessage = (text, type = 'success') => {
        setMessage({ text, type });
        setTimeout(() => setMessage({ text: '', type: '' }), 4000);
    };

    // --- Quiz Handlers ---
    const handleAddQuestion = () => {
        setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswer: '' }]);
    };

    const handleQuestionChange = (index, field, value) => {
        const newQuestions = [...questions];
        newQuestions[index][field] = value;
        setQuestions(newQuestions);
    };

    const handleOptionChange = (qIndex, oIndex, value) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex] = value;
        setQuestions(newQuestions);
    };

    const submitQuiz = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/quizzes', {
                title: quizTitle,
                description: quizDesc,
                timeLimit,
                questions
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            showMessage('Quiz successfully created!');
            setQuizTitle(''); setQuizDesc(''); setTimeLimit(10);
            setQuestions([{ questionText: '', options: ['', '', '', ''], correctAnswer: '' }]);
        } catch (error) {
            showMessage(error.response?.data?.message || 'Error creating quiz', 'error');
        }
    };

    // --- Flashcard Handlers ---
    const submitFlashcard = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/flashcards', {
                category: fcCategory,
                frontText: fcFront,
                backText: fcBack
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            showMessage('Flashcard added successfully!');
            setFcFront(''); setFcBack(''); // keep category to easily add more
        } catch (error) {
            showMessage(error.response?.data?.message || 'Error creating flashcard', 'error');
        }
    };

    return (
        <div className="max-w-6xl mx-auto py-8">
            <div className="flex items-center space-x-3 mb-10">
                <Settings className="w-10 h-10 text-indigo-600" />
                <h1 className="text-4xl font-extrabold text-slate-800">Admin Console</h1>
            </div>

            {message.text && (
                <div className={`p-4 mb-8 rounded-xl font-medium border ${message.type === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
                    {message.text}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Create Quiz Section */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 text-white flex items-center">
                        <FileText className="w-6 h-6 mr-3" />
                        <h2 className="text-2xl font-bold">Create New Quiz</h2>
                    </div>
                    <form onSubmit={submitQuiz} className="p-6 space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Quiz Title</label>
                            <input
                                type="text" required value={quizTitle} onChange={(e) => setQuizTitle(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="E.g., Intro to Machine Learning"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            <div className="col-span-3">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                                <input
                                    type="text" required value={quizDesc} onChange={(e) => setQuizDesc(e.target.value)}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Mins</label>
                                <input
                                    type="number" required min="1" value={timeLimit} onChange={(e) => setTimeLimit(e.target.value)}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            </div>
                        </div>

                        <div className="border-t border-slate-200 pt-6">
                            <h3 className="font-bold text-slate-800 mb-4 text-lg">Questions ({questions.length})</h3>
                            {questions.map((q, qIndex) => (
                                <div key={qIndex} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-4">
                                    <div className="mb-4">
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Question {qIndex + 1}</label>
                                        <input
                                            type="text" required value={q.questionText} onChange={(e) => handleQuestionChange(qIndex, 'questionText', e.target.value)}
                                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                            placeholder="What is..."
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        {q.options.map((opt, oIndex) => (
                                            <input
                                                key={oIndex} type="text" required value={opt} onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                                                placeholder={`Option ${oIndex + 1}`}
                                            />
                                        ))}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Correct Answer (Must match an option exactly)</label>
                                        <input
                                            type="text" required value={q.correctAnswer} onChange={(e) => handleQuestionChange(qIndex, 'correctAnswer', e.target.value)}
                                            className="w-full px-4 py-2 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-green-50"
                                            placeholder="Paste the exact text of the correct option here"
                                        />
                                    </div>
                                </div>
                            ))}
                            <button
                                type="button" onClick={handleAddQuestion}
                                className="w-full py-3 border-2 border-dashed border-indigo-200 text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 hover:border-indigo-400 transition flex items-center justify-center space-x-2"
                            >
                                <PlusCircle className="w-5 h-5" />
                                <span>Add Another Question</span>
                            </button>
                        </div>

                        <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition flex items-center justify-center space-x-2">
                            <Save className="w-5 h-5" />
                            <span>Publish Quiz</span>
                        </button>
                    </form>
                </div>

                {/* Create Flashcards Section */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden h-fit">
                    <div className="bg-pink-600 px-6 py-5 text-white flex items-center">
                        <Layers className="w-6 h-6 mr-3" />
                        <h2 className="text-2xl font-bold">Add Flashcards</h2>
                    </div>
                    <form onSubmit={submitFlashcard} className="p-6 space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Category / Deck Name</label>
                            <input
                                type="text" required value={fcCategory} onChange={(e) => setFcCategory(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
                                placeholder="E.g., Spanish Basics"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Front (Question / Word)</label>
                            <textarea
                                required rows="3" value={fcFront} onChange={(e) => setFcFront(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none resize-none"
                                placeholder="Hola"
                            ></textarea>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Back (Answer / Definition)</label>
                            <textarea
                                required rows="3" value={fcBack} onChange={(e) => setFcBack(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none resize-none"
                                placeholder="Hello"
                            ></textarea>
                        </div>

                        <button type="submit" className="w-full py-4 bg-pink-600 text-white font-bold rounded-xl shadow-lg hover:bg-pink-700 transition flex items-center justify-center space-x-2">
                            <Save className="w-5 h-5" />
                            <span>Save Flashcard</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
