import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Award, FileText, Layout } from 'lucide-react';

const Home = () => {
    return (
        <div className="w-full flex-grow flex flex-col items-center">
            {/* Hero Section */}
            <div className="w-full bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 py-20 px-6 rounded-3xl shadow-2xl relative overflow-hidden mb-16 text-center">
                {/* Decorative background circle */}
                <div className="absolute top-0 left-1/2 rounded-full bg-white/5 w-96 h-96 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 relative z-10 tracking-tight">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">EduSmart</span>
                </h1>
                <p className="text-xl md:text-2xl text-indigo-100 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
                    The ultimately engaging, feature-rich educational platform designed to gamify your learning experience and boost your success.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 relative z-10">
                    <Link to="/register" className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition duration-300 transform text-lg w-full sm:w-auto">
                        Get Started Free
                    </Link>
                    <Link to="/login" className="px-8 py-4 bg-indigo-700 bg-opacity-50 border border-indigo-400 text-white font-bold rounded-full hover:bg-opacity-70 transition duration-300 text-lg w-full sm:w-auto">
                        I have an account
                    </Link>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto w-full px-4 mb-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-800 mb-4">Why choose EduSmart?</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">Our platform combines cutting-edge educational tools with gamification to keep you engaged.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { title: 'Interactive Quizzes', icon: <Layout className="w-8 h-8 text-indigo-500" />, desc: 'Test your knowledge with timed quizzes and real-time score tracking.' },
                        { title: 'Flashcards', icon: <BookOpen className="w-8 h-8 text-pink-500" />, desc: 'Master new languages and concepts through interactive 3D flashcards.' },
                        { title: 'Cheat Sheets', icon: <FileText className="w-8 h-8 text-blue-500" />, desc: 'Download curated cheat sheets or upload your own to share with the community.' },
                        { title: 'Leaderboards', icon: <Award className="w-8 h-8 text-yellow-500" />, desc: 'Compete globally and earn printable certificates when you excel.' },
                    ].map((feature, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition duration-300 group">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
