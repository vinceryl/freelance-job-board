import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

// Import MUI components
import { Card, CardContent, Typography, Box, CircularProgress, Alert } from '@mui/material';

function MyApplications() {
    const [applications, setApplications] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const { token } = useContext(AuthContext);

    useEffect(() => {
        const fetchApplications = async () => {
            if (!token) {
                setError("You must be logged in to view your applications.");
                setLoading(false);
                return;
            }

            try {
                const config = { headers: { 'Authorization': `Bearer ${token}` } };
                const response = await axios.get('http://localhost:3001/api/applications/my-applications', config);
                setApplications(response.data);
            } catch (err) {
                console.error('Error fetching applications:', err);
                setError('Failed to load your applications.');
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, [token]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;
    }

    return (
        <Box sx={{ mt: 3 }}>
            <Typography variant="h5" gutterBottom>My Submitted Applications</Typography>
            {applications.length === 0 ? (
                <Typography>You have not applied to any jobs yet.</Typography>
            ) : (
                applications.map(app => (
                    <Card key={app.application_id} sx={{ mb: 2 }}>
                        <CardContent>
                            <Typography variant="h6">Job Title: {app.job_title}</Typography>
                            <Typography variant="body1" sx={{ mt: 1, fontStyle: 'italic', color: 'text.secondary' }}>
                                My Proposal: "{app.proposal}"
                            </Typography>
                            <Typography variant="caption" display="block" sx={{ mt: 2 }}>
                                Applied on: {new Date(app.application_date).toLocaleDateString()}
                            </Typography>
                        </CardContent>
                    </Card>
                ))
            )}
        </Box>
    );
}

export default MyApplications;