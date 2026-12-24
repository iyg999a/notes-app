const passport = require('passport');
const userModel = require('../models/user.model');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/api/auth/google/callback'
        },

        async (accessToken, refreshToken, profile, done) => {
            try {
                const email = profile.emails?.[0]?.value;

                if (!email || !profile._json.email_verified) {
                    return done(null, false);
                }

                let user = await userModel.findOne({
                    googleId: profile.id
                });

                if (user) {
                    return done(null, user);
                }

                const existingUser = await userModel.findOne({ email });

                if (existingUser) {
                    return done(null, false);
                }

                user = await userModel.create({
                    googleId: profile.id,
                    username: profile.displayName,
                    email,
                    avatar: profile.photos?.[0]?.value,
                    emailVerified: true
                });

                return done(null, user);

            } catch (error) {
                return done(error, null);
            }
        }
    )
);

module.exports = passport;