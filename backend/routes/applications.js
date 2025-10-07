const express = require('express');
const db = require('../db');
const { protect } = require('../middleware/authMiddleware'); // Import the middleware

const router = express.Router();

// --- GET ALL APPLICATIONS FOR THE LOGGED-IN FREELANCER (PROTECTED) ---
// This route will be at GET /api/applications/my-applications
router.get('/my-applications', protect, async (req, res) => {
    // Get the user's ID and type from the token
    const { userId, userType } = req.user;

    // Make sure only freelancers can access this
    if (userType !== 'freelancer') {
        return res.status(403).json({ message: 'Forbidden: Only freelancers can view their applications.' });
    }

    try {
        // Fetch all applications submitted by this freelancer
        // Join with the Jobs table to get the job title
        const [applications] = await db.query(
            `SELECT a.application_id, a.proposal, a.application_date, j.title AS job_title
             FROM Applications a
             JOIN Jobs j ON a.job_id = j.job_id
             WHERE a.freelancer_id = ?
             ORDER BY a.application_date DESC`,
            [userId] // Use the ID from the token
        );

        res.json(applications);
    } catch (error) {
        console.error('Error fetching freelancer applications:', error);
        res.status(500).json({ message: 'Server error while fetching applications.' });
    }
});

module.exports = router;