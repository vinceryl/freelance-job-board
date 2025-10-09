import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link as RouterLink } from 'react-router-dom';
import { Card, CardContent, Typography, Box, CircularProgress, Link, Alert } from '@mui/material';

// The component now accepts the 'searchQuery' as a prop
function JobList({ searchQuery }) {
    const [jobs, setJobs] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    // --- THE MOST IMPORTANT CHANGE ---
    // The useEffect hook will now re-run whenever the 'searchQuery' prop changes.
    useEffect(() => {
        const fetchJobs = async () => {
            setLoading(true);
            setError('');
            try {
                // Pass the search query as a parameter to the API call
                const response = await axios.get('http://localhost:3001/api/jobs', {
                    params: { search: searchQuery }
                });
                setJobs(response.data);
            } catch (err) {
                console.error('Error fetching jobs:', err);
                setError('Failed to load jobs.');
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, [searchQuery]); // Dependency array now includes searchQuery

    // ... (The rest of the component's JSX for rendering is the same)
    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
                <CircularProgress />
            </Box>
        );
    }
    if (error) {
        return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;
    }
    return (
        <Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
                Open Jobs
            </Typography>
            {jobs.length === 0 ? (
                <Typography>No jobs found matching your search criteria.</Typography>
            ) : (
                jobs.map(job => (
                    <Card key={job.job_id} sx={{ mb: 2.5, boxShadow: 3 }}>
                        <CardContent>
                            {/* ... Card content is the same ... */}
                            <Typography variant="h5" component="div">
                                <Link component={RouterLink} to={`/jobs/${job.job_id}`} underline="hover" sx={{ color: 'primary.main', fontWeight: 'medium' }}>
                                    {job.title}
                                </Link>
                            </Typography>
                            <Typography sx={{ mb: 1.5, mt: 0.5 }} color="text.secondary">
                                Company: {job.company_name || 'N/A'}
                            </Typography>
                            <Typography variant="body2" sx={{ mb: 2 }}>
                                {job.description}
                            </Typography>
                            <Typography variant="h6" component="p" sx={{ fontWeight: 'bold' }}>
                                Salary Budget: ₱{job.budget ? parseFloat(job.budget).toFixed(2) : 'N/A'}
                            </Typography>
                        </CardContent>
                    </Card>
                ))
            )}
        </Box>
    );
}

export default JobList;