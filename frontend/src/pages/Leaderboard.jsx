import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Medal, Award } from 'lucide-react';

const Leaderboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/auth/leaderboard');
                setUsers(data);
            } catch (error) {
                console.error("Error fetching leaderboard", error);
            } finally {
                setLoading(false);
            }
        };

        fetchLeaderboard();
    }, []);

    if (loading) return <div className="text-center py-20 text-lg font-bold text-slate-500">Loading Leaderboard...</div>;

    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center p-4 bg-amber-100 rounded-full mb-6 shadow-sm border border-amber-200">
                    <Trophy className="w-12 h-12 text-amber-500" />
                </div>
                <h1 className="text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">Global Leaderboard</h1>
                <p className="text-slate-500 text-lg">See how you rank against the smartest learners on EduSmart.</p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

                <div className="relative z-10 p-8">
                    {users.length === 0 ? (
                        <div className="text-center text-slate-500 py-10">No scores recorded yet. Be the first!</div>
                    ) : (
                        <div className="space-y-4">
                            {users.map((user, index) => (
                                <div
                                    key={user._id}
                                    className={`flex items-center justify-between p-5 rounded-2xl transition-all ${index === 0 ? 'bg-gradient-to-r from-amber-100 to-yellow-50 border border-amber-200 shadow-md transform scale-[1.02]' : index === 1 ? 'bg-slate-100 border border-slate-200' : index === 2 ? 'bg-orange-50 border border-orange-100' : 'bg-white border border-slate-100 hover:bg-slate-50'}`}
                                >
                                    <div className="flex items-center space-x-6">
                                        <div className={`w-12 h-12 flex items-center justify-center rounded-full font-bold text-xl shadow-sm ${index === 0 ? 'bg-amber-400 text-white' : index === 1 ? 'bg-slate-300 text-slate-700' : index === 2 ? 'bg-orange-300 text-orange-800' : 'bg-slate-100 text-slate-500'}`}>
                                            {index === 0 ? <Trophy className="w-6 h-6" /> : index === 1 ? <Medal className="w-6 h-6" /> : index === 2 ? <Award className="w-6 h-6" /> : `#${index + 1}`}
                                        </div>
                                        <div>
                                            <h3 className={`text-xl font-bold ${index === 0 ? 'text-amber-800' : 'text-slate-800'}`}>{user.name}</h3>
                                            <p className={`text-sm font-medium ${index === 0 ? 'text-amber-600' : 'text-slate-500'}`}>{user.email}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`text-3xl font-extrabold font-mono tracking-tighter ${index === 0 ? 'text-amber-600' : 'text-indigo-600'}`}>
                                            {user.score}
                                        </div>
                                        <div className={`text-xs font-bold uppercase tracking-wider mt-1 ${index === 0 ? 'text-amber-500/70' : 'text-slate-400'}`}>
                                            Points
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Leaderboard;
