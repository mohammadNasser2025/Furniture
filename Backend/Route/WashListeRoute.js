const express = require('express');
const WashListeController = require('../Controller/WashListeController');
const router = express.Router();

router.post('/',WashListeController.AddWashliste);
router.get('/:id',WashListeController.getWasById);
router.get('/', WashListeController.getAllWashItems);
router.delete('/:id', WashListeController.deleteWashItem);
module.exports = router;
