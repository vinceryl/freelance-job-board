import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

// Import the MUI components we'll use for the modern design
import { 
    Typography, 
    Box, 
    Paper, 
    CircularProgress, 
    Alert, 
    List, 
    ListItem, 
    ListItemText, 
    Divider, 
    Button,
    Link
} from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description'; // A nice icon for the resume

function JobApplicationsPage() {
    const { jobId } = useParams();
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { token } = useContext(AuthContext);

    useEffect(() => {
        const fetchApplications = async () => {
            if (!token) return;
            try {
                const config = { headers: { 'Authorization': `Bearer ${token}` } };
                const response = await axios.get(`http://localhost:3001/api/jobs/${jobId}/applications`, config);
                setApplications(response.data);
            } catch (err) {
                setError('Failed to load applications. You may not be the owner of this job.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, [jobId, token]);

    if (loading) return <CircularProgress />;
    if (error) return <Alert severity="error">{error}</Alert>;

    return (
        <Box>
            <Typography variant="h4" component="h1" gutterBottom>
                Applications for Job #{jobId}
            </Typography>
            {applications.length === 0 ? (
                <Typography>No applications found for this job yet.</Typography>
            ) : (
                // Use Paper to give the list a contained, card-like appearance
                <Paper elevation={2}>
                    <List>
                        {applications.map((app, index) => (
                            // Use React.Fragment to handle keys and dividers correctly
                            <React.Fragment key={app.application_id}>
                                <ListItem alignItems="flex-start" sx={{ py: 2 }}>
                                    <ListItemText
                                        primary={
                                            <Typography variant="h6" component="p">
                                                Applicant: {app.full_name || app.username}
                                            </Typography>
                                        }
                                        secondary={
                                            <React.Fragment>
                                                <Typography
                                                    sx={{ display: 'inline' }}
                                                    component="span"
                                                    variant="body1"
                                                    color="text.primary"
                                                >
                                                    {app.proposal}
                                                </Typography>
                                                {/* Conditionally render the "View Resume" button */}
                                                {app.resume_path && (
                                                    <Box sx={{ mt: 1.5 }}>
                                                        <Button
                                                            variant="outlined"
                                                            size="small"
                                                            startIcon={<DescriptionIcon />}
                                                            href={`http://localhost:3001/${app.resume_path.replace(/\\/g, '/')}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            View Resume
                                                        </Button>
                                                    </Box>
                                                )}
                                            </React.Fragment>
                                        }
                                    />
                                </ListItem>
                                {/* Add a divider between items, but not after the last one */}
                                {index < applications.length - 1 && <Divider component="li" />}
                            </React.Fragment>
                        ))}
                    </List>
                </Paper>
            )}
        </Box>
    );
}

export default JobApplicationsPage;