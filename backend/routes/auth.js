const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); // Make sure this line is here
const db = require('../db');

const router = express.Router();

// --- USER REGISTRATION ROUTE ---
router.post('/register', async (req, res) => {
    const { username, email, password, user_type } = req.body;
    if (!username || !email || !password || !user_type) {
        return res.status(400).json({ message: 'All fields are required.' });
    }
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const [userResult] = await connection.query(
            'INSERT INTO Users (username, email, password_hash, user_type) VALUES (?, ?, ?, ?)',
            [username, email, hashedPassword, user_type]
        );
        const newUserId = userResult.insertId;
        if (user_type === 'freelancer') {
            await connection.query('INSERT INTO Freelancer_Profiles (freelancer_id) VALUES (?)', [newUserId]);
        } else if (user_type === 'client') {
            await connection.query('INSERT INTO Client_Profiles (client_id) VALUES (?)', [newUserId]);
        } else {
            throw new Error('Invalid user type');
        }
        await connection.commit();
        res.status(201).json({ message: 'User registered successfully!', userId: newUserId });
    } catch (error) {
        await connection.rollback();
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'Email or username already exists.' });
        }
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Server error during registration.' });
    } finally {
        connection.release();
    }
});

// --- USER LOGIN ROUTE ---
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }
    try {
        // Find the user by their email
        const [rows] = await db.query('SELECT * FROM Users WHERE email = ?', [email]);
        const user = rows[0];

        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // Compare the provided password with the stored hashed password
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // --- NEW CODE STARTS HERE ---
        // If credentials are correct, create a JWT payload including the username
        const payload = {
            userId: user.user_id,
            userType: user.user_type,
            username: user.username // Add the username to the token
        };
        // --- NEW CODE ENDS HERE ---

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ message: 'Logged in successfully!', token: token });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login.' });
    }
});

module.exports = router;