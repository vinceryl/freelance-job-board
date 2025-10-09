import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Button, TextField, Box, Typography, Alert } from '@mui/material';

function UpdateUsernameForm() {
    const [username, setUsername] = useState('');
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { token } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        try {
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            const body = { username };
            const response = await axios.put('http://localhost:3001/api/profiles/user/username', body, config);
            setIsError(false);
            setMessage(response.data.message);
            setUsername(''); // Clear the form
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Failed to update username.');
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Typography variant="h5" gutterBottom>Change Username</Typography>
            <TextField label="New Username" value={username} onChange={(e) => setUsername(e.target.value)} required fullWidth margin="normal" />
            <Button type="submit" variant="contained">Save Username</Button>
            {message && <Alert severity={isError ? 'error' : 'success'} sx={{ mt: 2 }}>{message}</Alert>}
        </Box>
    );
}
export default UpdateUsernameForm;