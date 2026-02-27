import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Clock, CheckCircle } from 'lucide-react';

const QuizList = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/quizzes', {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setQuizzes(data);
            } catch (error) {
                console.error("Error fetching quizzes", error);
            } finally {
                setLoading(false);
            }
        };

        fetchQuizzes();
    }, []);

    if (loading) return <div className="text-center py-20 text-lg font-bold text-slate-500">Loading Quizzes...</div>;

    return (
        <div className="max-w-5xl mx-auto py-8">
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-extrabold text-slate-800 mb-4">Available Quizzes</h1>
                <p className="text-slate-500 text-lg">Test your knowledge and earn points to climb the leaderboard.</p>
            </div>

            {quizzes.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center text-slate-500">
                    No quizzes available at the moment. Check back later!
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.map((quiz) => (
                        <div key={quiz._id} className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow overflow-hidden group">
                            <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 p-6 flex items-center justify-center">
                                <h3 className="text-2xl font-bold text-white text-center line-clamp-2">{quiz.title}</h3>
                            </div>
                            <div className="p-6">
                                <p className="text-slate-600 mb-6 line-clamp-3 text-sm h-16">{quiz.description}</p>
                                <div className="flex justify-between items-center mb-6 text-sm text-slate-500 font-medium">
                                    <div className="flex items-center space-x-1">
                                        <Clock className="w-4 h-4 text-indigo-500" />
                                        <span>{quiz.timeLimit} Minutes</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                                        <span>Earn Points</span>
                                    </div>
                                </div>
                                <Link
                                    to={`/quizzes/${quiz._id}`}
                                    className="block w-full text-center py-3 bg-indigo-50 text-indigo-600 font-bold rounded-xl hover:bg-indigo-600 hover:text-white transition-colors"
                                >
                                    Start Quiz
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {user.role === 'admin' && (
                <div className="mt-8 text-center bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                    <p className="text-indigo-800 font-bold">Admin: Send POST requests to `/api/quizzes` to create new quizzes.</p>
                </div>
            )}
        </div>
    );
};

export default QuizList;
