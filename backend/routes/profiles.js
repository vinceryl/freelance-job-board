const express = require('express');
const bcrypt = require('bcryptjs'); // Needed for password change
const db = require('../db');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();


// --- NEW CODE STARTS HERE ---

// --- GET CLIENT PROFILE (PROTECTED CLIENT ROUTE) ---
// This will be at GET /api/profiles/client
router.get('/client', protect, async (req, res) => {
    const { userId, userType } = req.user;

    if (userType !== 'client') {
        return res.status(403).json({ message: 'Forbidden' });
    }

    try {
        const [rows] = await db.query('SELECT * FROM Client_Profiles WHERE client_id = ?', [userId]);
        if (rows.length === 0) {
            // This case can happen if a user was created but their profile wasn't.
            return res.status(404).json({ message: 'Client profile not found.' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching client profile:', error);
        res.status(500).json({ message: 'Server error while fetching profile.' });
    }
});

// --- NEW CODE ENDS HERE ---


// --- UPDATE CLIENT PROFILE (COMPANY NAME) ---
router.put('/client', protect, async (req, res) => {
    const { userId, userType } = req.user;
    const { company_name } = req.body;
    if (userType !== 'client') {
        return res.status(403).json({ message: 'Forbidden' });
    }
    if (!company_name) {
        return res.status(400).json({ message: 'Company name is required.' });
    }
    try {
        await db.query('UPDATE Client_Profiles SET company_name = ? WHERE client_id = ?', [company_name, userId]);
        res.json({ message: 'Profile updated successfully.' });
    } catch (error) {
        console.error('Error updating client profile:', error);
        res.status(500).json({ message: 'Server error while updating profile.' });
    }
});

// --- UPDATE USERNAME (PROTECTED FOR ALL USERS) ---
router.put('/user/username', protect, async (req, res) => {
    const { userId } = req.user;
    const { username } = req.body;
    if (!username) {
        return res.status(400).json({ message: 'Username is required.' });
    }
    try {
        await db.query('UPDATE Users SET username = ? WHERE user_id = ?', [username, userId]);
        res.json({ message: 'Username updated successfully. Please log in again to see the change.' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'That username is already taken.' });
        }
        console.error('Error updating username:', error);
        res.status(500).json({ message: 'Server error while updating username.' });
    }
});

// --- CHANGE PASSWORD (PROTECTED FOR ALL USERS) ---
router.put('/user/password', protect, async (req, res) => {
    const { userId } = req.user;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
        return res.status(400).json({ message: 'Old and new passwords are required.' });
    }

    try {
        // 1. Get the current password hash from the DB
        const [rows] = await db.query('SELECT password_hash FROM Users WHERE user_id = ?', [userId]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'User not found.' });
        }
        const storedHash = rows[0].password_hash;

        // 2. Compare the provided old password with the stored hash
        const isMatch = await bcrypt.compare(oldPassword, storedHash);
        if (!isMatch) {
            return res.status(401).json({ message: 'Incorrect old password.' });
        }

        // 3. Hash the new password and update it in the DB
        const salt = await bcrypt.genSalt(10);
        const newHashedPassword = await bcrypt.hash(newPassword, salt);
        await db.query('UPDATE Users SET password_hash = ? WHERE user_id = ?', [newHashedPassword, userId]);

        res.json({ message: 'Password changed successfully.' });
    } catch (error) {
        console.error('Error changing password:', error);
        res.status(500).json({ message: 'Server error while changing password.' });
    }
});

module.exports = router;