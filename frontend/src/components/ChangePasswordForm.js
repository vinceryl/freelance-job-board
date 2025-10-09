import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Button, TextField, Box, Typography, Alert } from '@mui/material';

function ChangePasswordForm() {
    const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '' });
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { token } = useContext(AuthContext);

    const handleChange = (e) => {
        setPasswords({ ...passwords, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        try {
            const config = { headers: { 'Authorization': `Bearer ${token}` } };
            const response = await axios.put('http://localhost:3001/api/profiles/user/password', passwords, config);
            setIsError(false);
            setMessage(response.data.message);
            setPasswords({ oldPassword: '', newPassword: '' }); // Clear the form
        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || 'Failed to change password.');
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Typography variant="h5" gutterBottom>Change Password</Typography>
            <TextField label="Old Password" name="oldPassword" type="password" value={passwords.oldPassword} onChange={handleChange} required fullWidth margin="normal" />
            <TextField label="New Password" name="newPassword" type="password" value={passwords.newPassword} onChange={handleChange} required fullWidth margin="normal" />
            <Button type="submit" variant="contained">Change Password</Button>
            {message && <Alert severity={isError ? 'error' : 'success'} sx={{ mt: 2 }}>{message}</Alert>}
        </Box>
    );
}
export default ChangePasswordForm;