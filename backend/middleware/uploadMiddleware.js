const multer = require('multer');
const path = require('path');

// Set up storage engine
const storage = multer.diskStorage({
    destination: './uploads/', // The folder to save files in
    filename: function(req, file, cb) {
        // Create a unique filename to prevent overwriting
        // Filename will be like: resume-1665590400000.pdf
        cb(null, 'resume-' + Date.now() + path.extname(file.originalname));
    }
});

// Initialize upload
const upload = multer({
    storage: storage,
    limits: { fileSize: 10000000 }, // Limit file size to 10MB
    fileFilter: function(req, file, cb) {
        // Allow only certain file types
        checkFileType(file, cb);
    }
});

// Function to check file type
function checkFileType(file, cb) {
    const filetypes = /pdf|doc|docx/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Resumes can only be PDF, DOC, or DOCX files!');
    }
}

module.exports = upload;