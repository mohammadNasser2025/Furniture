const multer = require('multer');
const path = require('path');

// Configuration du stockage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Nettoie le nom du fichier et ajoute un timestamp
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext).replace(/\s+/g, '-').replace(/[^\w\-]/gi, '');
    cb(null, Date.now() + '-' + baseName + ext);
  }
});

// Filtrage des types de fichiers
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp','image/avif' ,'image/svg+xml'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('❌ Seuls les fichiers JPEG, JPG et PNG sont autorisés'), false);
  }
};

// Limite de taille (par exemple 5 Mo)
const limits = {
  fileSize: 5 * 1024 * 1024 // 5 MB
};

// Export de l'instance multer avec les options
const upload = multer({
  storage,
  fileFilter,
  limits
});

module.exports = upload;
