import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link as RouterLink } from 'react-router-dom'; // Import Link for the "Sign Up" text

// Import MUI components
import { Button, TextField, Box, Typography, Paper, Alert, Link, Container } from '@mui/material';

function LoginPage() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        try {
            const response = await axios.post('http://localhost:3001/api/auth/login', formData);
            login(response.data.token);
            setMessage('Logged in successfully! Redirecting...');
            setTimeout(() => navigate('/'), 1500);
        } catch (error) {
            setIsError(true);
            if (error.response && error.response.data) {
                setMessage(error.response.data.message);
            } else {
                setMessage('Login failed. Please try again.');
            }
        }
    };

    return (
        // Use a Container to constrain the width and center the content
        <Container component="main" maxWidth="xs">
            {/* Use Paper for a card-like effect with a shadow */}
            <Paper 
                elevation={3} // Controls the shadow depth
                sx={{ 
                    marginTop: 8,
                    padding: 4,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    borderRadius: 2 // Slightly more rounded corners
                }}
                component="form" 
                onSubmit={handleSubmit}
            >
                <Typography component="h1" variant="h4" sx={{ fontWeight: 'bold' }}>
                    Login
                </Typography>
                
                <TextField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    fullWidth
                    margin="normal"
                    autoFocus // Automatically focus this field
                />
                
                <TextField
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    fullWidth
                    margin="normal"
                />
                
                <Button 
                    type="submit" 
                    variant="contained" 
                    fullWidth 
                    sx={{ mt: 3, mb: 2, py: 1.5 }} // Add vertical margin and padding
                >
                    Login
                </Button>

                {/* Add a link to the registration page for new users */}
                <Typography align="center">
                    <Link component={RouterLink} to="/register" variant="body2">
                        {"Don't have an account? Sign Up"}
                    </Link>
                </Typography>

                {message && (
                    <Alert severity={isError ? 'error' : 'success'} sx={{ mt: 2, width: '100%' }}>
                        {message}
                    </Alert>
                )}
            </Paper>
        </Container>
    );
}

export default LoginPage;