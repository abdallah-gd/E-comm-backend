const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: function (req, file, cb){
    let modelFolder = "uploads/users";

    if (!fs.existsSync(modelFolder)){
      fs.mkdirSync(modelFolder, { recursive: true });
    }
    cb(null,modelFolder)
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));

  }

});

const imageFilter = (req, file, cb) =>{

  const allowedImageTypes = [
    'image/jpeg',
    'image/jpg', 
    'image/png',
    'image/gif',
  ];
  if (allowedImageTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid image type: ${file.mimetype}. Only JPEG, PNG, GIF images are allowed.`), false);
  }
};


const uploadImages = multer({
  storage: storage,
  fileFilter: imageFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files:10
  }
});

// Middleware for single image upload
const uploadSingleImage = (fieldName) => {
  return (req, res, next) => {
    uploadImages.single(fieldName)(req, res, (err) => {
      if (err) {
        return handleUploadError(err, req, res, next);
      }
      next();
    });
  };
};

// Error handling middleware
const handleUploadError = (error, req, res, next) => {  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large. Maximum size is 5MB.'
      });
    }
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        message: 'Too many files. Maximum is 10 files.'
      });
    }
    if (error.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        message: 'Unexpected field name in file upload.'
      });
    }
    if (error.code === 'LIMIT_FIELD_COUNT') {
      return res.status(400).json({
        success: false,
        message: 'Too many fields in form data.'
      });
    }
  }
  
  // Handle file type validation errors
  if (error.message && (
    error.message.includes('Invalid image type') || 
    error.message.includes('Invalid file type')
  )) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }

  // Handle other multer errors
  if (error.message && error.message.includes('Unexpected field')) {
    return res.status(400).json({
      success: false,
      message: 'Unexpected field in form data.'
    });
  }

  // Handle file system errors
  if (error.code === 'ENOENT') {
    return res.status(500).json({
      success: false,
      message: 'File system error occurred.'
    });
  }

  // Handle permission errors
  if (error.code === 'EACCES') {
    return res.status(500).json({
      success: false,
      message: 'Permission denied for file upload.'
    });
  }

  // Generic error response
  return res.status(500).json({
    success: false,
    message: 'File upload error occurred.',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
  });
};

module.exports = {
  uploadSingleImage,
  handleUploadError
}; 