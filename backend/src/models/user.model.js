const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        select: false
    },

    googleId: {
        type: String,
        unique: true,
        sparse: true
    },

    avatar: {
        type: String
    },

    emailVerified: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

const userModel = mongoose.model('user', userSchema);

module.exports = userModel;