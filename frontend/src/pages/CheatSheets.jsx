import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FileText, Download, UploadCloud, X } from 'lucide-react';

const CheatSheets = () => {
    const { user } = useContext(AuthContext);
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);

    // Upload form state
    const [file, setFile] = useState(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [showUploadModal, setShowUploadModal] = useState(false);

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/documents', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setDocuments(data);
        } catch (error) {
            console.error("Error fetching documents", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('document', file);
        formData.append('title', title);
        formData.append('description', description);

        try {
            await axios.post('http://localhost:5000/api/documents', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            fetchDocuments();
            setShowUploadModal(false);
            setFile(null);
            setTitle('');
            setDescription('');
        } catch (error) {
            console.error("Upload error", error);
            alert("Error uploading file");
        } finally {
            setIsUploading(false);
        }
    };

    if (loading) return <div className="text-center py-20 text-lg font-bold text-slate-500">Loading Cheat Sheets...</div>;

    return (
        <div className="max-w-6xl mx-auto py-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-extrabold text-slate-800 mb-2">Cheat Sheets Library</h1>
                    <p className="text-slate-500 text-lg text-center md:text-left">Download resources to speed up your learning.</p>
                </div>
                {user.role === 'admin' && (
                    <button
                        onClick={() => setShowUploadModal(true)}
                        className="mt-4 md:mt-0 px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-md hover:bg-indigo-700 transition flex items-center space-x-2"
                    >
                        <UploadCloud className="w-5 h-5" />
                        <span>Upload Document</span>
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {documents.map((doc) => (
                    <div key={doc._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition flex flex-col h-full">
                        <div className="flex items-start space-x-4 mb-4">
                            <div className="p-3 bg-emerald-50 rounded-xl">
                                <FileText className="w-8 h-8 text-emerald-500" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-slate-800 line-clamp-1" title={doc.title}>{doc.title}</h3>
                                <p className="text-xs text-slate-400 mt-1">Uploaded by Admin</p>
                            </div>
                        </div>
                        <p className="text-slate-600 text-sm flex-grow mb-6 line-clamp-3">{doc.description}</p>
                        <a
                            href={doc.fileUrl.startsWith('http') ? doc.fileUrl : `http://localhost:5000${doc.fileUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center space-x-2 py-3 bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 font-bold rounded-xl border border-slate-200 hover:border-emerald-200 transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            <span>Download PDF</span>
                        </a>
                    </div>
                ))}
            </div>

            {documents.length === 0 && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-16 text-center text-slate-500 flex flex-col items-center">
                    <FileText className="w-16 h-16 text-slate-200 mb-4" />
                    <p className="text-xl font-medium">No cheat sheets available yet.</p>
                </div>
            )}

            {/* Upload Modal for Admins */}
            {showUploadModal && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex justify-center items-center p-4">
                    <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden relative">
                        <div className="bg-indigo-600 px-6 py-4 flex justify-between items-center text-white">
                            <h3 className="text-xl font-bold">Upload Resource</h3>
                            <button onClick={() => setShowUploadModal(false)} className="text-indigo-200 hover:text-white transition">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleUpload} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                                <input
                                    type="text" required value={title} onChange={(e) => setTitle(e.target.value)}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                                <textarea
                                    required value={description} onChange={(e) => setDescription(e.target.value)}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" rows="3"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">File (PDF/DOC)</label>
                                <input
                                    type="file" required onChange={(e) => setFile(e.target.files[0])}
                                    className="w-full text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
                                />
                            </div>
                            <button
                                type="submit" disabled={isUploading || !file}
                                className={`w-full py-3 rounded-xl text-white font-bold transition-all mt-4 ${isUploading || !file ? 'bg-indigo-300' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                            >
                                {isUploading ? 'Uploading...' : 'Upload Now'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CheatSheets;
