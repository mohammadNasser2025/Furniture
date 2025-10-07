const express = require('express');
const router = express.Router();
const AdminController = require('../Controller/AdminController')
router.post('/', AdminController.LoginAdmin);

module.exports = router;
