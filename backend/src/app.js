const express = require('express');
const authRoutes = require('./routes/auth.routes');
const noteRoutes = require('./routes/notes.routes');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const passport = require('./config/passport');
const connectDB = require('./db/db');

const app = express();

app.set('trust proxy', 1);

const allowedOrigins = [
    process.env.CLIENT_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
    process.env.NODE_ENV !== 'production' ? 'http://localhost:5173' : null
]
    .filter(Boolean)
    .map((origin) => origin.replace(/\/+$/, ''));

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(null, false);
    },
    credentials: true
}));
app.use(passport.initialize());
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res)=>{
    res.send("Hello World");
});

app.use('/api', async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('Database connection error:', error);
        return res.status(500).json({ message: 'Database connection failed' });
    }
});

app.use('/api/auth', authRoutes);
app.use('/api/note', noteRoutes);

module.exports = app;