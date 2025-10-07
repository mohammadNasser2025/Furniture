const express = require('express');
const router = express.Router();
const DashboardController = require('../Controller/DashboardController');

// Routes avec chemins différents
router.get('/products/count', DashboardController.getCountProduct);
router.get('/users/count', DashboardController.getCountUsers);
router.get('/order/count',DashboardController.getCountOrder);
module.exports = router;
