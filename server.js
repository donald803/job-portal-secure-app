/*
Student Name: Donald Attu
Student ID: 8991022
activity: Secure Client-Server Application
File: server.js

Description:
Main backend server for the Job Portal application.
Handles API routes, database connection, authentication,
file upload, and admin access control.
*/
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const auth = require('./middleware/auth');
const User = require('./models/User');
const Job = require('./models/Job');

const app = express();

// allow frontend
app.use(cors());

// parse json
app.use(express.json());

// connect database
mongoose.connect(process.env.MONGO_URI || "mongodb+srv://donaldattu202_db_user:Pass.word11@cluster0.nfisugg.mongodb.net/jobportal?retryWrites=true&w=majority")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

// file upload setup
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 1000000 },
    fileFilter: (req, file, cb) => {
        const allowed = /pdf|doc|docx/;
        const ok = allowed.test(path.extname(file.originalname).toLowerCase());
        if (ok) cb(null, true);
        else cb("Only documents allowed");
    }
});

// logger
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// test route
app.get('/', (req, res) => {
    res.send('API running');
});

// login (auto create + password check)
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields" });
    }

    try {
        let user = await User.findOne({ email });

        // create user if not exists
        if (!user) {
            const hashed = await bcrypt.hash(password, 10);

            user = new User({
                email,
                password: hashed,
                role: email === "admin@test.com" ? "admin" : "user"
            });

            await user.save();
        }

        // check password
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json({ message: "Invalid password" });
        }

        res.json({
            message: "Login successful",
            role: user.role
        });

    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

// search
app.get('/search', (req, res) => {
    const query = req.query.query || '';
    res.json({
        results: [`Result for: ${query}`]
    });
});

// upload
app.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
    }

    res.json({
        message: 'File uploaded',
        file: req.file.filename
    });
});

// admin route
app.get('/admin', auth, (req, res) => {
    res.json({ message: 'Welcome Admin Panel' });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});