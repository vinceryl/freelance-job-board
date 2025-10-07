import React, { useContext } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// --- NEW CODE STARTS HERE ---
// Add Avatar and IconButton to the MUI imports
import { AppBar, Toolbar, Typography, Button, Box, Avatar, IconButton } from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle'; // Import the icon
// --- NEW CODE ENDS HERE ---

function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        <RouterLink to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                            Freelance Job Board
                        </RouterLink>
                    </Typography>

                    {user ? (
                        // If the user is logged in
                        <>
                            {/* --- NEW CODE STARTS HERE --- */}
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                color="inherit"
                            >
                                <AccountCircle />
                            </IconButton>
                            <Typography sx={{ mr: 2 }}>
                                {user.username} {/* Display the username from the context */}
                            </Typography>
                            {/* --- NEW CODE ENDS HERE --- */}

                            {user.userType === 'client' && <Button color="inherit" component={RouterLink} to="/dashboard/client">Dashboard</Button>}
                            {user.userType === 'freelancer' && <Button color="inherit" component={RouterLink} to="/dashboard/freelancer">Dashboard</Button>}
                            <Button color="inherit" onClick={handleLogout}>Logout</Button>
                        </>
                    ) : (
                        // If the user is logged out
                        <>
                            <Button color="inherit" component={RouterLink} to="/login">Login</Button>
                            <Button color="inherit" component={RouterLink} to="/register">Register</Button>
                        </>
                    )}
                </Toolbar>
            </AppBar>
        </Box>
    );
}

export default Navbar;