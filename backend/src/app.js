const express = require('express');
const authRoutes = require('./routes/auth.routes');
const noteRoutes = require('./routes/notes.routes');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const passport = require('./config/passport');

const app = express();
app.use(cors({
    origin : 'http://localhost:5173',
    credentials :true
}));
app.use(passport.initialize());
app.use(express.json());
app.use(cookieParser())

app.get('/', (req, res)=>{
    res.send("Hello World");
})
app.use('/api/auth', authRoutes);
app.use('/api/note', noteRoutes);

module.exports = app;