const express = require('express');
const authController = require('../controllers/auth.controller');
const  authMiddleware  = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.post('/logout', authController.logoutUser);
router.get('/getUserDetails',authMiddleware.authMiddleware, authController.getUserDetails);
router.patch('/EditUserDetails',authMiddleware.authMiddleware, authController.editProfile);

module.exports = router;