const express = require('express');
const router = express.Router();
const upload = require('../middleware/multerMiddleware');
const { protect } = require('../middleware/auth');
const { uploadFile } = require('../controllers/fileController');

router.post('/upload', protect, upload.single('file'), uploadFile);

module.exports = router;
