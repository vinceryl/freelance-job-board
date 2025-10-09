import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Button, TextField, Typography, Paper, Alert } from '@mui/material';

function CreateJobForm({ onJobPosted }) { // Accept a function to refresh the job list
    const [formData, setFormData] = useState({ title: '', description: '', budget: '' });
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { token } = useContext(AuthContext);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        try {
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            const response = await axios.post('http://localhost:3001/api/jobs', formData, config);
            setIsError(false);
            setMessage(response.data.message);
            setFormData({ title: '', description: '', budget: '' }); // Clear form
            if (onJobPosted) {
                onJobPosted(); // Call the refresh function
            }
        } catch (error) {
            setIsError(true);
            if (error.response && error.response.data) {
                setMessage(error.response.data.message);
            } else {
                setMessage('Failed to create job.');
            }
        }
    };

    return (
        <Paper component="form" onSubmit={handleSubmit} sx={{ padding: 3, mt: 3 }}>
            <Typography variant="h5" component="h2" gutterBottom>
                Post a New Job
            </Typography>
            
            {/* --- THE LABELS ARE NOW UPDATED --- */}
            <TextField label="Job Title*" name="title" value={formData.title} onChange={handleChange} required fullWidth margin="normal" />
            <TextField label="Job Description*" name="description" value={formData.description} onChange={handleChange} required fullWidth multiline rows={4} margin="normal" />
            
            <TextField label="Salary Budget (PHP)" name="budget" type="number" value={formData.budget} onChange={handleChange} fullWidth margin="normal" />
            
            <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
                Post Job
            </Button>
            {message && <Alert severity={isError ? 'error' : 'success'} sx={{ mt: 2 }}>{message}</Alert>}
        </Paper>
    );
}

export default CreateJobForm;