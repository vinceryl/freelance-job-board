import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle, Alert, Typography, Box, Grid } from '@mui/material';

function ApplicationModal({ open, onClose, jobId }) {
    // State for all form fields
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        proposal: ''
    });
    const [resume, setResume] = useState(null);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { token, user } = useContext(AuthContext); // Get the user object

    // This effect pre-fills the form with the user's email
    useEffect(() => {
        if (user) {
            // You would fetch the full profile here in a real app,
            // but for now, we can pre-fill the email from the token if you add it.
            // Or just leave it for the user to fill.
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setResume(e.target.files[0]);
    };

    const handleSubmit = async () => {
        const data = new FormData();
        data.append('firstName', formData.firstName);
        data.append('lastName', formData.lastName);
        data.append('email', formData.email);
        data.append('proposal', formData.proposal);
        if (resume) {
            data.append('resume', resume);
        }

        try {
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            await axios.post(`http://localhost:3001/api/jobs/${jobId}/apply`, data, config);
            
            setIsError(false);
            setMessage('Application submitted successfully!');
            setTimeout(() => {
                onClose();
                setMessage('');
                // Reset form
                setFormData({ firstName: '', lastName: '', email: '', proposal: '' });
                setResume(null);
            }, 2000);
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Failed to submit application.');
        }
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>Job Application</DialogTitle>
            <DialogContent>
                {/* Use Grid for a nice two-column layout for the name */}
                <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={12} sm={6}>
                        <TextField label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} required fullWidth />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required fullWidth />
                    </Grid>
                </Grid>
                <TextField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} required fullWidth margin="normal" />
                <TextField label="Your Proposal / Cover Letter" name="proposal" value={formData.proposal} onChange={handleChange} required fullWidth multiline rows={5} margin="normal" />
                
                <Box sx={{ mt: 2 }}>
                    <Button variant="outlined" component="label">
                        Upload Resume
                        <input type="file" name="resume" hidden onChange={handleFileChange} />
                    </Button>
                    {resume && <Typography sx={{ ml: 2, display: 'inline' }}>{resume.name}</Typography>}
                </Box>

                {message && <Alert severity={isError ? 'error' : 'success'} sx={{ mt: 2 }}>{message}</Alert>}
            </DialogContent>
            <DialogActions sx={{ p: '16px 24px' }}>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={handleSubmit} variant="contained" size="large">Submit Application</Button>
            </DialogActions>
        </Dialog>
    );
}

export default ApplicationModal;