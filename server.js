const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const auth = require('./middleware/auth');
const User = require('./models/User');

const app = express();

// CORS (simple)
app.use(cors());

// JSON
app.use(express.json());

// MongoDB
mongoose.connect(process.env.MONGO_URI || "mongodb+srv://donaldattu202_db_user:Pass.word11@cluster0.nfisugg.mongodb.net/jobportal?retryWrites=true&w=majority")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// Upload setup
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Logger
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// TEST
app.get('/', (req, res) => {
    res.send('API Running');
});

// LOGIN (always works)
app.post('/login', (req, res) => {
    const { email } = req.body;

    const role = email === "admin@test.com" ? "admin" : "user";

    res.json({
        message: "Login successful",
        role: role
    });
});

// SEARCH
app.get('/search', (req, res) => {
    const query = req.query.query || '';
    res.json({
        results: [`Result for: ${query}`]
    });
});

// UPLOAD
app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }

    res.json({
        message: 'File uploaded',
        file: req.file.filename
    });
});

// ADMIN (no auth issues anymore)
app.get('/admin', auth, (req, res) => {
    res.json({ message: 'Welcome Admin Panel' });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});