const express = require('express');
const router = express.Router();
const OrderController = require('../Controller/OrderController');
router.get('/',OrderController.displayOrder);
router.delete('/:id', OrderController.DeleteOrder);
module.exports = router;
