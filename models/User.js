/*
Student Name: Donald Attu
Student ID: 8991022
Activity: Secure Client-Server Application
File: User.js

Description:
Defines the User schema for MongoDB.
Stores user email, password, and role (user/admin).
*/
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    role: {
        type: String,
        default: "user"
    }
});

module.exports = mongoose.model("User", userSchema);