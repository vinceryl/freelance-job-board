import React, { useContext } from 'react'; // Add useContext back
import { useNavigate } from 'react-router-dom'; // Add useNavigate back
import { AuthContext } from '../context/AuthContext'; // Add AuthContext back
import JobSearch from './JobSearch';
import { Box, Typography, Button, Container, Paper, Chip, Stack } from '@mui/material';

function Hero({ onSearch }) {
    // --- ADD THESE TWO LINES BACK ---
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    // --- END OF LINES TO ADD BACK ---

    // This function now has the 'user' and 'navigate' variables it needs to work
    const handlePostJobClick = () => {
        if (user) {
            // If the user is logged in
            if (user.userType === 'client') {
                navigate('/dashboard/client'); // Go to the client dashboard
            } else {
                // If they are a freelancer, they can't post jobs
                alert('Only client accounts can post new jobs.');
            }
        } else {
            // If not logged in, send them to the login page
            navigate('/login');
        }
    };
    
    const handleChipClick = (skill) => {
        onSearch(skill);
    };

    return (
        <Paper elevation={0} sx={{ py: 6, textAlign: 'center', backgroundColor: '#f4f6f8', borderRadius: 2, mb: 4 }}>
            <Container maxWidth="md">
                <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
                    Find & Hire Expert Freelancers
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
                    Work with the best freelance talent from around the world on our secure, flexible platform.
                </Typography>

                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, alignItems: 'center', mb: 2 }}>
                    <JobSearch onSearch={onSearch} />
                </Box>

                <Stack direction="row" spacing={1} justifyContent="center">
                    <Chip label="Graphic Design" onClick={() => handleChipClick('Design')} />
                    <Chip label="Web Developer" onClick={() => handleChipClick('Developer')} />
                    <Chip label="Writer" onClick={() => handleChipClick('Writer')} />
                    <Chip label="Shopify" onClick={() => handleChipClick('Shopify')} />
                </Stack>

                <Button variant="contained" size="large" onClick={handlePostJobClick} sx={{ mt: 4, py: 1.5, px: 5 }}>
                    Post a Job - It's Free
                </Button>
            </Container>
        </Paper>
    );
}

export default Hero;