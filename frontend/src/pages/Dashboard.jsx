import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Award, BookOpen, Layers, Star, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useContext(AuthContext);

    if (!user) return null;

    return (
        <div className="max-w-7xl mx-auto py-8">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 mb-8 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <h1 className="text-4xl font-extrabold text-slate-800 mb-2 relative z-10">
                    Welcome back, <span className="text-indigo-600">{user.name}</span>! 👋
                </h1>
                <p className="text-slate-500 text-lg relative z-10 mb-8">Ready to expand your knowledge today?</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg transform transition hover:-translate-y-1">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold">Total Score</h3>
                            <Award className="w-8 h-8 text-indigo-200" />
                        </div>
                        <p className="text-5xl font-extrabold">{user.score || 0}</p>
                        <p className="text-indigo-100 mt-2 text-sm">Keep playing to reach the top of the leaderboard!</p>
                    </div>

                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold text-slate-800">Your Role</h3>
                            <Star className="w-8 h-8 text-amber-400" />
                        </div>
                        <p className="text-2xl font-bold text-slate-700 capitalize">{user.role}</p>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Take a Quiz', icon: <PlayCircle className="w-6 h-6" />, path: '/quizzes', color: 'bg-blue-500 hover:bg-blue-600' },
                    { label: 'Study Flashcards', icon: <Layers className="w-6 h-6" />, path: '/flashcards', color: 'bg-pink-500 hover:bg-pink-600' },
                    { label: 'View Cheat Sheets', icon: <BookOpen className="w-6 h-6" />, path: '/documents', color: 'bg-emerald-500 hover:bg-emerald-600' },
                    { label: 'Check Leaderboard', icon: <Award className="w-6 h-6" />, path: '/leaderboard', color: 'bg-amber-500 hover:bg-amber-600' }
                ].map((action, idx) => (
                    <Link key={idx} to={action.path} className={`${action.color} text-white rounded-xl p-4 flex flex-col items-center justify-center h-32 shadow-md transition-all transform hover:-translate-y-1`}>
                        <div className="bg-white/20 p-3 rounded-full mb-3">
                            {action.icon}
                        </div>
                        <span className="font-bold">{action.label}</span>
                    </Link>
                ))}
            </div>

            {user.role === 'admin' && (
                <div className="mt-12 bg-red-50 border border-red-100 rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-red-800 mb-2">Admin Dashboard Interface</h2>
                    <p className="text-red-600 mb-4">As an admin, you can create quizzes, add flashcards, and manage resources via the API endpoints.</p>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
