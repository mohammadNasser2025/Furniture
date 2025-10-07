const express = require('express');
const userController = require('../Controller/UserController');

const router = express.Router();

router.post('/Register', userController.registerUser);
router.post('/Login', userController.loginUser);
module.exports = router;
