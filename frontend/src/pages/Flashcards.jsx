import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Layers } from 'lucide-react';

const Flashcards = () => {
    const [flashcards, setFlashcards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [flipped, setFlipped] = useState({});

    useEffect(() => {
        const fetchFlashcards = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/flashcards', {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
                setFlashcards(data);
            } catch (error) {
                console.error("Error fetching flashcards", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFlashcards();
    }, []);

    const handleFlip = (id) => {
        setFlipped(prev => ({ ...prev, [id]: !prev[id] }));
    };

    if (loading) return <div className="text-center py-20 text-lg font-bold text-slate-500">Loading Flashcards...</div>;

    return (
        <div className="max-w-6xl mx-auto py-8">
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center p-3 bg-pink-100 rounded-full mb-4">
                    <Layers className="w-8 h-8 text-pink-600" />
                </div>
                <h1 className="text-4xl font-extrabold text-slate-800 mb-4">Interactive Flashcards</h1>
                <p className="text-slate-500 text-lg max-w-2xl mx-auto">Master new concepts, vocabulary, and facts with our 3D interactive flashcards. Click a card to flip it over.</p>
            </div>

            {flashcards.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center text-slate-500">
                    No flashcards available right now.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {flashcards.map((card) => (
                        <div
                            key={card._id}
                            className="perspective-1000 w-full h-64 cursor-pointer group"
                            onClick={() => handleFlip(card._id)}
                        >
                            <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${flipped[card._id] ? 'rotate-y-180' : ''}`}>
                                {/* Front */}
                                <div className="absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-md border border-slate-200 p-8 flex flex-col justify-center items-center text-center group-hover:shadow-xl group-hover:border-pink-200 transition-all">
                                    <div className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider text-pink-500 bg-pink-50 px-3 py-1 rounded-full">
                                        {card.category}
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-800 mt-4">{card.frontText}</h3>
                                    <p className="mt-8 text-sm text-slate-400 font-medium tracking-wide">Click to flip</p>
                                </div>

                                {/* Back */}
                                <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-pink-500 to-indigo-600 rounded-2xl shadow-xl p-8 rotate-y-180 flex flex-col justify-center items-center text-center text-white">
                                    <h3 className="text-xl font-medium leading-relaxed">{card.backText}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Flashcards;
