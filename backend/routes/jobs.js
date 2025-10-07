const upload = require('../middleware/uploadMiddleware');
const express = require('express');
const db = require('../db');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// --- CREATE A NEW JOB (PROTECTED CLIENT ROUTE) ---
router.post('/', protect, async (req, res) => {
    const { userId, userType } = req.user;
    if (userType !== 'client') {
        return res.status(403).json({ message: 'Forbidden: Only clients can post jobs.' });
    }
    const { title, description, budget } = req.body;
    if (!title || !description) {
        return res.status(400).json({ message: 'Title and description are required.' });
    }
    try {
        const [result] = await db.query(
            'INSERT INTO Jobs (client_id, title, description, budget) VALUES (?, ?, ?, ?)',
            [userId, title, description, budget]
        );
        res.status(201).json({ message: 'Job created successfully!', jobId: result.insertId });
    } catch (error) { // CORRECTED CATCH BLOCK
        console.error('Error creating job:', error);
        res.status(500).json({ message: 'Server error while creating job.' });
    }
});

// --- APPLY FOR A JOB (PROTECTED FREELANCER ROUTE) ---
router.post('/:jobId/apply', protect, upload.single('resume'), async (req, res) => {
    const { userId, userType } = req.user;
    const { jobId } = req.params;
    const { proposal, firstName, lastName, email } = req.body;
    if (userType !== 'freelancer') {
        return res.status(403).json({ message: 'Forbidden' });
    }
    if (!proposal || !firstName || !lastName || !email) {
        return res.status(400).json({ message: 'All fields are required.' });
    }
    const resumePath = req.file ? req.file.path : null;
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        await connection.query(
            'INSERT INTO Applications (job_id, freelancer_id, proposal, resume_path, applicant_first_name, applicant_last_name, applicant_email) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [jobId, userId, proposal, resumePath, firstName, lastName, email]
        );
        await connection.query(
            'UPDATE Freelancer_Profiles SET first_name = ?, last_name = ? WHERE freelancer_id = ?',
            [firstName, lastName, userId]
        );
        await connection.commit();
        res.status(201).json({ message: 'Application submitted successfully!' });
    } catch (error) {
        await connection.rollback();
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'You have already applied for this job.' });
        }
        console.error('Error submitting application:', error);
        res.status(500).json({ message: 'Server error while submitting application.' });
    } finally {
        connection.release();
    }
});

// --- GET ALL OPEN JOBS (PUBLIC ROUTE) with SEARCH ---
router.get('/', async (req, res) => {
    try {
        const { search } = req.query;
        let sql = `SELECT j.job_id, j.title, j.description, j.budget, j.created_at, c.company_name
                   FROM Jobs j
                   LEFT JOIN Client_Profiles c ON j.client_id = c.client_id
                   WHERE j.status = 'open'`;
        const params = [];
        if (search) {
            sql += ` AND (j.title LIKE ? OR j.description LIKE ?)`;
            params.push(`%${search}%`);
            params.push(`%${search}%`);
        }
        sql += ` ORDER BY j.created_at DESC`;
        const [jobs] = await db.query(sql, params);
        res.json(jobs);
    } catch (error) {
        console.error('Error fetching jobs:', error);
        res.status(500).json({ message: 'Server error while fetching jobs.' });
    }
});

// --- GET MY JOBS (PROTECTED CLIENT ROUTE) ---
// Note: This specific route comes BEFORE the general '/:jobId' route
router.get('/my-jobs', protect, async (req, res) => {
    const { userId, userType } = req.user;
    if (userType !== 'client') {
        return res.status(403).json({ message: 'Forbidden: Only clients can view their posted jobs.' });
    }
    try {
        const [jobs] = await db.query('SELECT * FROM Jobs WHERE client_id = ? ORDER BY created_at DESC', [userId]);
        res.json(jobs);
    } catch (error) {
        console.error('Error fetching client jobs:', error);
        res.status(500).json({ message: 'Server error while fetching jobs.' });
    }
});

// --- GET ALL APPLICATIONS FOR A SPECIFIC JOB (PROTECTED CLIENT ROUTE) ---
router.get('/:jobId/applications', protect, async (req, res) => {
    const { userId, userType } = req.user;
    const { jobId } = req.params;

    if (userType !== 'client') {
        return res.status(403).json({ message: 'Forbidden: Only clients can view applications.' });
    }

    try {
        const [jobRows] = await db.query('SELECT client_id FROM Jobs WHERE job_id = ?', [jobId]);
        if (jobRows.length === 0 || jobRows[0].client_id !== userId) {
            return res.status(404).json({ message: 'Job not found or you are not the owner.' });
        }

        const [applications] = await db.query(
            `SELECT a.application_id, a.proposal, a.application_date, u.username, fp.full_name, a.resume_path, a.applicant_first_name, a.applicant_last_name
             FROM Applications a
             LEFT JOIN Freelancer_Profiles fp ON a.freelancer_id = fp.freelancer_id
             LEFT JOIN Users u ON fp.freelancer_id = u.user_id
             WHERE a.job_id = ?
             ORDER BY a.application_date DESC`,
            [jobId]
        );

        res.json(applications);
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({ message: 'Server error while fetching applications.' });
    }
});

// --- GET A SINGLE JOB BY ID (PUBLIC ROUTE) ---
// IMPORTANT: This general route must come AFTER more specific routes like '/my-jobs'
router.get('/:jobId', async (req, res) => {
    try {
        const { jobId } = req.params;
        const [rows] = await db.query(
            `SELECT j.job_id, j.title, j.description, j.budget, j.created_at, c.company_name
             FROM Jobs j
             LEFT JOIN Client_Profiles c ON j.client_id = c.client_id
             WHERE j.job_id = ?`,
            [jobId]
        );
        if (rows.length === 0) {
            return res.status(404).json({ message: 'Job not found.' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching single job:', error);
        res.status(500).json({ message: 'Server error while fetching job.' });
    }
});

// --- DELETE A JOB (PROTECTED CLIENT ROUTE) ---
router.delete('/:jobId', protect, async (req, res) => {
    const { userId, userType } = req.user;
    const { jobId } = req.params;
    if (userType !== 'client') {
        return res.status(403).json({ message: 'Forbidden' });
    }
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const [jobRows] = await connection.query('SELECT client_id FROM Jobs WHERE job_id = ?', [jobId]);
        if (jobRows.length === 0 || jobRows[0].client_id !== userId) {
            await connection.rollback();
            return res.status(404).json({ message: 'Job not found or you are not the owner.' });
        }
        await connection.query('DELETE FROM Jobs WHERE job_id = ?', [jobId]);
        await connection.commit();
        res.json({ message: 'Job deleted successfully.' });
    } catch (error) {
        await connection.rollback();
        console.error('Error deleting job:', error);
        res.status(500).json({ message: 'Server error while deleting job.' });
    } finally {
        connection.release();
    }
});

module.exports = router;