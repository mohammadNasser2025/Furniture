const express = require('express');
const router = express.Router();
const productController = require('../Controller/ProductController');
const upload = require('../middleware/upload');

// Routes pour gérer les produits
router.post('/', upload.single('image'), productController.addProduct); // Ajout d'un produit
router.get('/', productController.getProduct); // Récupération de tous les produits
router.delete('/:id', productController.deleteProduct); // Suppression d'un produit
router.get('/:id', productController.getProductById); // Récupération d'un produit par ID
router.put('/:id', upload.single('image'), productController.UpdateProductById); // Mise à jour d'un produit
// router.get('/', productController.getProductPaginate);
module.exports = router;

