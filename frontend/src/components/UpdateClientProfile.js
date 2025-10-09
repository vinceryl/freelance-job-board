import React, { useState, useEffect, useContext } from 'react'; // Add useEffect
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Button, TextField, Box, Typography, Alert } from '@mui/material';

function UpdateClientProfile({ onProfileUpdate }) {
    const [companyName, setCompanyName] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { token } = useContext(AuthContext);

    // --- NEW: FETCH CURRENT PROFILE DATA ---
    useEffect(() => {
        const fetchProfile = async () => {
            if (!token) return;
            try {
                const config = { headers: { 'Authorization': `Bearer ${token}` } };
                const response = await axios.get('http://localhost:3001/api/profiles/client', config);
                // Pre-fill the form with the current company name
                if (response.data.company_name) {
                    setCompanyName(response.data.company_name);
                }
            } catch (error) {
                console.error("Failed to fetch client profile", error);
            }
        };
        fetchProfile();
    }, [token]); // Run this effect when the component loads (and token is available)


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