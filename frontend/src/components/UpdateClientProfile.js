import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Button, TextField, Box, Typography, Alert } from '@mui/material';

function UpdateClientProfile({ onProfileUpdate }) { // Prop to trigger refresh
    const [companyName, setCompanyName] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { token } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        try {
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            const body = { company_name: companyName };
            const response = await axios.put('http://localhost:3001/api/profiles/client', body, config);
            
            setIsError(false);
            setMessage(response.data.message);
            
            // Call the refresh function if it exists
            if (onProfileUpdate) {
                onProfileUpdate();
            }

        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Failed to update profile.');
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2, mb: 4 }}>
            <Typography variant="h5" gutterBottom>My Profile</Typography>
            <TextField
                label="Company Name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
                fullWidth
                margin="normal"
            />
            <Button type="submit" variant="contained">Update Profile</Button>
            {message && <Alert severity={isError ? 'error' : 'success'} sx={{ mt: 2 }}>{message}</Alert>}
        </Box>
    );
}

export default UpdateClientProfile;