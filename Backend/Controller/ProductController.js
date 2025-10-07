const db = require('../Config/db');
const multer = require('multer');
const path = require('path');

// Configuration de multer pour gérer le stockage des fichiers d'images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext).replace(/\s+/g, '-').replace(/[^\w\-]/gi, '');
    cb(null, Date.now() + '-' + baseName + ext);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('❌ Seuls les fichiers JPEG, JPG et PNG sont autorisés'), false);
  }
};

const limits = {
  fileSize: 5 * 1024 * 1024 // 5 Mo
};

const upload = multer({
  storage,
  fileFilter,
  limits
});


const addProduct = (req, res) => {
  const { name, category, price } = req.body;
  const image = req.file ? req.file.filename : null;
  console.log('🧾 Requête reçue :', { name, category, price, image, file: req.file });
  // Vérifie si tous les champs sont remplis
  if (!name || !category || !price || !image) {
    return res.status(400).json({ message: 'Tous les champs sont requis.' });
  }

  // Requête SQL pour insérer un produit
  const sql = "INSERT INTO item (Price, Photo, Nom, Id_Category) VALUES (?, ?, ?, ?)";
  db.query(sql, [price, image, name, category], (err, result) => {
    if (err) {
      console.error("Erreur SQL:", err);  // Log de l'erreur
      return res.status(500).json({
        message: 'Erreur lors de l\'ajout du produit',
        error: err.message || 'Erreur inconnue',
      });
    }

    // Réponse en cas de succès
    res.status(201).json({
      message: 'Produit ajouté avec succès',
      id: result.insertId,
      name: name,
      price: price,
      category: category,
      image: image,
    });
  });
};


// Supprimer un produit
const deleteProduct = (req, res) => {
  const productId = req.params.id;
  const sql = 'DELETE FROM item WHERE Id = ?';
  db.query(sql, [productId], (err, result) => {
    if (err) {
      console.error('❌ Erreur suppression produit : ', err);
      return res.status(500).json({ message: 'Erreur lors de la suppression du produit' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }

    console.log('✅ Produit supprimé avec succès');
    res.status(200).json({ message: 'Produit supprimé avec succès' });
  });
};
// Obtenir tous les produits
const getProduct = (req, res) => {
  const sql = 'SELECT * FROM item';

  db.query(sql, (err, results) => {
    if (err) {
      console.error('❌ Erreur lors de la récupération des produits :', err);
      return res.status(500).json({ message: 'Erreur serveur' });
    }

    res.status(200).json(results);
  });
};

// Obtenir un produit par ID
const getProductById = (req, res) => {
  const Id = req.params.id;
  const sql = 'SELECT * FROM item WHERE Id = ?';
  db.query(sql, [Id], (err, result) => {
    if (err) {
      console.error('Erreur SQL :', err);
      return res.status(500).json({ message: 'Erreur serveur' });
    }
    return res.status(200).json(result);
  });
};

// Mettre à jour un produit
const UpdateProductById = (req, res) => {
  const Id = req.params.id;
  const { name, category, price } = req.body;
  const image = req.file ? req.file.filename : req.body.image;

  if (!name || !category || !price) {
    return res.status(400).json({ message: 'Champs requis manquants' });
  }

  const sql = req.file
    ? 'UPDATE item SET Price = ?, Photo = ?, Nom = ?, Id_Category = ? WHERE Id = ?'
    : 'UPDATE item SET Price = ?, Nom = ?, Id_Category = ? WHERE Id = ?';

  const values = req.file
    ? [price, image, name, category, Id]
    : [price, name, category, Id];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Erreur SQL:', err);
      return res.status(500).json({ message: 'Erreur SQL' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }

    res.status(200).json({ message: 'Produit mis à jour avec succès' });
  });
};

const searchProducts = (req, res) => {
  const { q } = req.query;

  const sql = `
    SELECT * FROM item
    WHERE LOWER(Nom) LIKE LOWER(?)
  `;
  const values = [`%${q}%`];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('❌ Erreur SQL (searchProducts) :', err);
      return res.status(500).json({ message: 'Erreur lors de la recherche' });
    }

    res.status(200).json(result);
  });
};
module.exports = { getProduct, addProduct, deleteProduct, 
  getProductById, UpdateProductById 
  ,searchProducts};
