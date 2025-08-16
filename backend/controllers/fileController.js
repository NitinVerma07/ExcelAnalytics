const path = require('path');

exports.uploadFile = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  // Ideally, you would save file info, parse Excel, etc.
  // For now, just return success with filename and path.

  res.json({
    message: 'File uploaded successfully',
    filename: req.file.filename,
    path: req.file.path,
  });
};
