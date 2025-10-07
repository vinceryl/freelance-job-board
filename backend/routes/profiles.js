const express = require('express');
const db = require('../db');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// --- UPDATE CLIENT PROFILE (PROTECTED CLIENT ROUTE) ---
// This will be at PUT /api/profiles/client
router.put('/client', protect, async (req, res) => {
    const { userId, userType } = req.user;
    const { company_name } = req.body;

    // Ensure only clients can access this
    if (userType !== 'client') {
        return res.status(403).json({ message: 'Forbidden: Only clients can update their profile.' });
    }

    if (!company_name) {
        return res.status(400).json({ message: 'Company name is required.' });
    }

    try {
        await db.query(
            'UPDATE Client_Profiles SET company_name = ? WHERE client_id = ?',
            [company_name, userId]
        );
        res.json({ message: 'Profile updated successfully.' });
    } catch (error) {
        console.error('Error updating client profile:', error);
        res.status(500).json({ message: 'Server error while updating profile.' });
    }
});

module.exports = router;