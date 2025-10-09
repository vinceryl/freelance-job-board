import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Button, TextField, Box, Typography, Paper, Alert, Select, MenuItem, InputLabel, FormControl } from '@mui/material';

function RegisterPage() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        user_type: 'freelancer'
    });
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        try {
            // CORRECTED LINE: The 'const response =' has been removed.
            await axios.post('http://localhost:3001/api/auth/register', formData);

            setIsError(false);
            setMessage("Registration successful! Redirecting to login...");
            setTimeout(() => {
                navigate('/login');
            }, 2000); 

        } catch (error) {
            setIsError(true);
            if (error.response && error.response.data) {
                setMessage(error.response.data.message);
            } else {
                setMessage('Registration failed. Please try again.');
            }
        }
    };

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Paper component="form" onSubmit={handleSubmit} sx={{ padding: 4, width: '100%', maxWidth: '400px' }}>
                <Typography variant="h4" component="h1" gutterBottom align="center">
                    Register
                </Typography>
                <TextField
                    label="Username"
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    fullWidth
                    margin="normal"
                />
                <TextField
                    label="Email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    fullWidth
                    margin="normal"
                />
                <TextField
                    label="Password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    fullWidth
                    margin="normal"
                />
                <FormControl fullWidth margin="normal">
                    <InputLabel id="user-type-label">Register as</InputLabel>
                    <Select
                        labelId="user-type-label"
                        name="user_type"
                        value={formData.user_type}
                        label="Register as"
                        onChange={handleChange}
                    >
                        <MenuItem value="freelancer">Freelancer</MenuItem>
                        <MenuItem value="client">Client</MenuItem>
                    </Select>
                </FormControl>
                <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
                    Register
                </Button>
                {message && (
                    <Alert severity={isError ? 'error' : 'success'} sx={{ mt: 2 }}>
                        {message}
                    </Alert>
                )}
            </Paper>
        </Box>
    );
}

export default RegisterPage;