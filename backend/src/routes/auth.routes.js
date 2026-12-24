const express = require('express');
const authController = require('../controllers/auth.controller');
const  authMiddleware  = require('../middlewares/auth.middleware');
const passport = require('passport');
const router = express.Router();

router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.post('/logout', authController.logoutUser);
router.get('/getUserDetails',authMiddleware.authMiddleware, authController.getUserDetails);
router.patch('/EditUserDetails',authMiddleware.authMiddleware, authController.editProfile);
router.get('/google',passport.authenticate("google", {scope:["profile", "email"]}));
router.get('/google/callback', (req, res, next) => {
    const clientUrl = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/+$/, '');
    passport.authenticate('google', { session: false }, (err, user) => {
        if (err || !user) {
            return res.redirect(`${clientUrl}/?error=google`);
        }
        req.user = user;
        return authController.googleLogin(req, res, next);
    })(req, res, next);
});
router.get('/me', authMiddleware.authMiddleware, (req, res) => {
    res.json({success : true, user:req.user})
});

module.exports = router;