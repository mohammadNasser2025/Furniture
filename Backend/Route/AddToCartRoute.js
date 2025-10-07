const express = require('express');
const router = express.Router();
const AddToCartController = require('../Controller/AddTocartController');

router.post('/', AddToCartController.AddToCart);
router.get('/:userId', AddToCartController.displayCartById);
router.delete('/:userId/item/:itemId', AddToCartController.DeleteItemToCart);
module.exports = router;
