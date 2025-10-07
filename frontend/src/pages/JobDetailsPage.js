import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Paper, Typography, CircularProgress, Button } from '@mui/material';
import ApplicationModal from '../components/ApplicationModal'; // Import the modal

function JobDetailsPage() {
    const { jobId } = useParams();
    const { user } = useContext(AuthContext);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false); // State to control the modal

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/api/jobs/${jobId}`);
                setJob(response.data);
            } catch (error) {
                console.error("Failed to fetch job details", error);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [jobId]);

    if (loading) return <CircularProgress />;
    if (!job) return <Typography>Job not found.</Typography>;

    return (
        <>
            <Paper sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom>{job.title}</Typography>
                <Typography variant="h6" color="text.secondary">Company: {job.company_name || 'N/A'}</Typography>
                <Typography variant="body1" sx={{ mt: 2 }}>{job.description}</Typography>
                <Typography variant="h5" sx={{ mt: 3 }}>
                    Budget: ${job.budget ? parseFloat(job.budget).toFixed(2) : 'N/A'}
                </Typography>

                {user && user.userType === 'freelancer' && (
                    // Button now opens the modal
                    <Button variant="contained" color="primary" sx={{ mt: 3 }} onClick={() => setModalOpen(true)}>
                        Apply for this Job
                    </Button>
                )}
            </Paper>

            {/* Render the modal component */}
            <ApplicationModal 
                open={modalOpen} 
                onClose={() => setModalOpen(false)} 
                jobId={jobId} 
            />
        </>
    );
}

export default JobDetailsPage;