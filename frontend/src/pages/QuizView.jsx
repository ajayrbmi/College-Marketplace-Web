import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Clock, AlertTriangle, Award } from 'lucide-react';

const QuizView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, updateUserContext } = useContext(AuthContext);

    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [result, setResult] = useState(null);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/quizzes/${id}`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setQuiz(data);
                setTimeLeft(data.timeLimit * 60); // convert to seconds
            } catch (error) {
                console.error("Error fetching quiz", error);
            } finally {
                setLoading(false);
            }
        };

        fetchQuiz();
    }, [id]);

    useEffect(() => {
        if (!quiz || submitted || timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit(null, true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [quiz, submitted, timeLeft]);

    const handleOptionSelect = (questionId, option) => {
        if (submitted) return;
        setAnswers(prev => ({ ...prev, [questionId]: option }));
    };

    const handleSubmit = async (e, autoSubmit = false) => {
        if (e) e.preventDefault();
        if (submitted) return;

        setSubmitted(true);
        // Format answers array
        const formattedAnswers = Object.keys(answers).map(qId => ({
            questionId: qId,
            selectedOption: answers[qId]
        }));

        try {
            const { data } = await axios.post(`http://localhost:5000/api/quizzes/${id}/submit`, { answers: formattedAnswers }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setResult(data);

            if (data.score >= 0 && updateUserContext) {
                updateUserContext({ score: (user.score || 0) + data.score });
            }
            setShowToast(true);
            setTimeout(() => setShowToast(false), 4000);
        } catch (error) {
            console.error("Submit error", error);
            alert(`Error submitting quiz! Details: ${error.response?.data?.message || error.message}`);
        }
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (loading) return <div className="text-center py-20">Loading Quiz...</div>;
    if (!quiz) return <div className="text-center py-20">Quiz not found</div>;

    const toastJSX = showToast ? (
        <div className="fixed top-24 right-10 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl shadow-2xl z-50 animate-bounce flex items-center space-x-3">
            <div className="bg-green-100 p-2 rounded-full"><Award className="w-5 h-5 text-green-600" /></div>
            <div>
                <p className="font-bold">Quiz Submitted Successfully!</p>
                <p className="text-sm">You earned {result?.score} points.</p>
            </div>
        </div>
    ) : null;

    return (
        <div className="max-w-4xl mx-auto py-8 relative">
            {toastJSX}
            <div className="bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden mb-8">
                <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 p-8 text-white flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{quiz.title}</h1>
                        <p className="text-indigo-200">{quiz.description}</p>
                    </div>
                    {!submitted && (
                        <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-mono text-xl font-bold bg-white/20 backdrop-blur-sm focus-within: ${timeLeft < 60 ? 'text-red-300 animate-pulse' : 'text-white'}`}>
                            <Clock className="w-5 h-5" />
                            <span>{formatTime(timeLeft)}</span>
                        </div>
                    )}
                </div>

                {!submitted ? (
                    <div className="p-8">
                        {quiz.questions.map((q, idx) => (
                            <div key={q._id} className="mb-10 last:mb-0">
                                <h3 className="text-lg font-bold text-slate-800 mb-4">
                                    <span className="text-indigo-500 mr-2">{idx + 1}.</span> {q.questionText}
                                </h3>
                                <div className="space-y-3">
                                    {q.options.map((option, oIdx) => (
                                        <div
                                            key={oIdx}
                                            onClick={() => handleOptionSelect(q._id, option)}
                                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${answers[q._id] === option ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-medium' : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50 text-slate-600'}`}
                                        >
                                            <div className="flex items-center">
                                                <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${answers[q._id] === option ? 'border-indigo-500' : 'border-slate-300'}`}>
                                                    {answers[q._id] === option && <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></div>}
                                                </div>
                                                {option}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <div className="mt-10 border-t pt-8">
                            <button
                                onClick={handleSubmit}
                                className="w-full md:w-auto px-10 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition"
                            >
                                Submit Quiz
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="p-12 text-center">
                        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Award className="w-12 h-12 text-green-600" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-800 mb-4">Quiz Completed!</h2>
                        {result && (
                            <div className="bg-slate-50 rounded-2xl p-8 max-w-sm mx-auto shadow-inner border border-slate-100">
                                <p className="text-slate-500 mb-2">You Scored</p>
                                <p className="text-6xl font-extrabold text-indigo-600 mb-6 font-mono">{result.score}</p>
                                <div className="flex justify-between text-sm font-medium text-slate-400 pb-2 border-b">
                                    <span>Earned Points</span>
                                    <span className="text-slate-700">{result.totalEarned}</span>
                                </div>
                                <div className="flex justify-between text-sm font-medium text-slate-400 pt-2">
                                    <span>Maximum Possible</span>
                                    <span className="text-slate-700">{result.totalPossible}</span>
                                </div>
                            </div>
                        )}
                        <div className="mt-8 flex justify-center space-x-4">
                            <button onClick={() => navigate('/quizzes')} className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 transition">Back to Quizzes</button>
                            <button onClick={() => navigate('/dashboard')} className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition">Go to Dashboard</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuizView;
