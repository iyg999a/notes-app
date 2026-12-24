const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const isSecureCookie = () =>
    process.env.VERCEL_ENV === 'production' ||
    process.env.VERCEL_ENV === 'preview' ||
    process.env.NODE_ENV === 'production';

const getCookieOptions = () => ({
    httpOnly: true,
    secure: isSecureCookie(),
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000
});

const getClearCookieOptions = () => ({
    httpOnly: true,
    secure: isSecureCookie(),
    sameSite: 'lax',
    path: '/'
});

const getClientUrl = () =>
    (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/+$/, '');

async function registerUser (req, res) {
    try {
        const {username, email, password} = req.body;

        const userAlreadyExists = await userModel.findOne({
            $or :[{username}, {email}]
        });

        if(userAlreadyExists){
            return res.status(409).json({message : "User Already Exists!"});
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({username, email, password : hash});

        const token = jwt.sign({
            id : user._id,
        }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie("token", token, getCookieOptions());

        return res.status(201).json({message : "Created"});
    } catch (error) {
        return res.status(500).json({ message: error.message || "Registration failed" });
    }
}
async function loginUser(req, res) {
    try {
        const {email, password} = req.body;

        const user = await userModel.findOne({
            email
        }).select('+password');

        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        if(!user.password){
            return res.status(401).json({message:"Please sign in with Google for this account"});
        }

        const isValidPassword = await bcrypt.compare(password, user.password);

        if(!isValidPassword){
            return res.status(401).json({message : "invalid password"});
        }

        const token = jwt.sign({
            id : user._id,
        }, process.env.JWT_SECRET, { expiresIn: '7d' });

        res.cookie("token", token, getCookieOptions());

        return res.status(200).json({message : "user logged in successfully"});
    } catch (error) {
        return res.status(500).json({ message: error.message || "Login failed" });
    }
}

async function getUserDetails(req, res) {
    try {
        const user = await userModel.findById(req.user.id).select('-password');

        if(!user){
            return res.status(404).json({
                message : "User not found!!"
            })
        }
        res.status(200).json({
            user
        })
    } catch (e) {
        res.status(500).json({
            message : e.message
        })
    }
}

async function logoutUser(req, res) {
    res.clearCookie("token", getClearCookieOptions());

    res.status(200).json({
        message: "logged out successfully"
    });
}
async function editProfile(req, res) {
    const  id  = req.user.id;
    const { username, email } = req.body;

    try {
        const updatedUser = await userModel.findOneAndUpdate(
            { _id: id },
            { $set: { username, email } },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating profile",
            error: error.message
        });
    }
}

async function googleLogin(req, res) {
    const clientUrl = getClientUrl();
    try {
        const user = req.user;

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.cookie('token', token, getCookieOptions());

        res.redirect(`${clientUrl}/dashboard`);

    } catch (error) {
        console.error(error);
        res.redirect(`${clientUrl}/?error=google`);
    }
}


module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getUserDetails,
    editProfile,
    googleLogin

};