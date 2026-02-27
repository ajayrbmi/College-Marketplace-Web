const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getDocuments, uploadDocument } = require('../controllers/documentController');
const { protect, admin } = require('../middlewares/authMiddleware');

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

function checkFileType(file, cb) {
    const filetypes = /pdf|doc|docx|ppt|pptx/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb('Documents only!');
    }
}

router.route('/')
    .get(getDocuments)
    .post(protect, admin, upload.single('document'), uploadDocument);

module.exports = router;
