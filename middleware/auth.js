/*
Student Name: Donald Attu
Student ID: 8991022
Activity: Secure Client-Server Application
File: auth.js

Description:
Middleware used to protect admin routes.
Checks user role before granting access.
*/
module.exports = (req, res, next) => {
    const role = req.headers['role'];

    if (role !== 'admin') {
        return res.status(403).json({ message: 'Access denied' });
    }

    next();
};