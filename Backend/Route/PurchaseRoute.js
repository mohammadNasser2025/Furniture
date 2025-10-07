const express = require('express');
const router = express.Router();
const PurchaseController = require('../Controller/PurchaseController');
router.post('/',PurchaseController.AddPurchase);
// router.get('/purchase-count/:userId', PurchaseController.CountPurchase);
router.get('/purchase-count/:userId',PurchaseController.CountPurchase);
module.exports = router;