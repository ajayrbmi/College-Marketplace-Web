const Document = require('../models/Document');

// @desc    Get all documents
// @route   GET /api/documents
// @access  Public
const getDocuments = async (req, res) => {
    try {
        const documents = await Document.find({}).populate('uploadedBy', 'name');
        res.json(documents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Upload new document
// @route   POST /api/documents
// @access  Private/Admin
const uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const document = new Document({
            title: req.body.title || req.file.originalname,
            description: req.body.description || '',
            fileUrl: `/uploads/${req.file.filename}`,
            uploadedBy: req.user._id
        });

        const createdDocument = await document.save();
        res.status(201).json(createdDocument);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDocuments,
    uploadDocument
};
