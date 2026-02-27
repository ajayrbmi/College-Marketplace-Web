import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, LogOut, Menu, User, Award, Layers, FileText, Settings } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;
    const linkClasses = (path) => `flex items-center space-x-1 font-medium transition-colors hover:text-indigo-400 ${isActive(path) ? 'text-indigo-500' : 'text-slate-600 dark:text-gray-300'}`;

    return (
        <nav className="bg-white dark:bg-slate-900 shadow-sm border-b dark:border-slate-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
                            <BookOpen className="h-8 w-8" />
                            <span className="font-bold text-2xl tracking-tight hidden sm:block text-slate-900 dark:text-white">EduSmart</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className={linkClasses('/')}>Home</Link>
                        {user && (
                            <>
                                <Link to="/dashboard" className={linkClasses('/dashboard')}><User className="w-4 h-4" /><span>Dashboard</span></Link>
                                <Link to="/quizzes" className={linkClasses('/quizzes')}><Layers className="w-4 h-4" /><span>Quizzes</span></Link>
                                <Link to="/flashcards" className={linkClasses('/flashcards')}><Layers className="w-4 h-4" /><span>Flashcards</span></Link>
                                <Link to="/documents" className={linkClasses('/documents')}><FileText className="w-4 h-4" /><span>Cheat Sheets</span></Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className={linkClasses('/admin')}><Settings className="w-4 h-4" /><span>Admin Area</span></Link>
                                )}
                            </>
                        )}
                        <Link to="/leaderboard" className={linkClasses('/leaderboard')}><Award className="w-4 h-4" /><span>Leaderboard</span></Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        {user ? (
                            <div className="flex items-center space-x-4">
                                <span className="text-sm font-medium text-slate-700 dark:text-gray-300 hidden sm:block">Hello, {user.name}</span>
                                <button
                                    onClick={handleLogout}
                                    className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none transition-colors"
                                >
                                    <LogOut className="h-4 w-4 sm:mr-2" />
                                    <span className="hidden sm:block">Logout</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-slate-600 hover:text-indigo-600 font-medium">Log in</Link>
                                <Link
                                    to="/register"
                                    className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
                                >
                                    Sign up
                                </Link>
                            </div>
                        )}
                        {/* Mobile menu button */}
                        <div className="flex items-center md:hidden">
                            <button className="text-slate-500 hover:text-slate-600 focus:outline-none">
                                <Menu className="h-6 w-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
