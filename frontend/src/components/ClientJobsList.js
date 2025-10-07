import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Card, CardContent, Typography, Box, CircularProgress, Button, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

// --- NEW CODE STARTS HERE ---
import { Link as RouterLink } from 'react-router-dom'; // Add this import
// --- NEW CODE ENDS HERE ---


function ClientJobsList({ refreshKey, onJobAction }) {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const { token } = useContext(AuthContext);

    useEffect(() => {
        const fetchJobs = async () => {
            if (!token) return;
            setLoading(true);
            try {
                const config = { headers: { 'Authorization': `Bearer ${token}` } };
                const response = await axios.get('http://localhost:3001/api/jobs/my-jobs', config);
                setJobs(response.data);
            } catch (error) {
                console.error('Failed to fetch client jobs', error);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, [token, refreshKey]);

    const handleDelete = async (jobId) => {
        if (window.confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
            try {
                const config = { headers: { 'Authorization': `Bearer ${token}` } };
                await axios.delete(`http://localhost:3001/api/jobs/${jobId}`, config);
                onJobAction();
            } catch (error) {
                console.error('Failed to delete job', error);
                alert('Could not delete job.');
            }
        }
    };

    if (loading) return <CircularProgress />;

    return (
        <Box sx={{ mt: 4 }}>
            <Typography variant="h5" gutterBottom>My Posted Jobs</Typography>
            {jobs.length === 0 ? (
                <Typography>You have not posted any jobs yet.</Typography>
            ) : (
                jobs.map(job => (
                    <Card key={job.job_id} sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <CardContent>
                            <Typography variant="h6">{job.title}</Typography>
                            <Typography color="text.secondary">Status: {job.status}</Typography>
                        </CardContent>
                        <Box sx={{ pr: 2 }}>
                            <IconButton color="error" onClick={() => handleDelete(job.job_id)}>
                                <DeleteIcon />
                            </IconButton>
                            
                            {/* --- NEW CODE STARTS HERE --- */}
                            {/* The "View Apps" button is now a link */}
                            <Button size="small" component={RouterLink} to={`/jobs/${job.job_id}/applications`}>View Apps</Button>
                            {/* --- NEW CODE ENDS HERE --- */}

                        </Box>
                    </Card>
                ))
            )}
        </Box>
    );
}

export default ClientJobsList;