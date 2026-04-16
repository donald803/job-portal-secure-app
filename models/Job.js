/*
Student Name: Donald Attu
Student ID: 8991022
Activity: Secure Client-Server Application
File: Job.js

Description:
Defines the Job schema for MongoDB.
Represents job listings with basic fields.
*/
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: String,
    company: String
});

module.exports = mongoose.model("Job", jobSchema);