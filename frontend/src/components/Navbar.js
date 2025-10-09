import React, { useContext } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// CORRECTED: 'IconButton' is removed from the import list
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';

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
                        <>
                            <Button
                                color="inherit"
                                component={RouterLink}
                                to="/profile"
                                startIcon={<AccountCircle />}
                            >
                                {user.username}
                            </Button>
                            {user.userType === 'client' && <Button color="inherit" component={RouterLink} to="/dashboard/client">Dashboard</Button>}
                            {user.userType === 'freelancer' && <Button color="inherit" component={RouterLink} to="/dashboard/freelancer">Dashboard</Button>}
                            <Button color="inherit" onClick={handleLogout}>Logout</Button>
                        </>
                    ) : (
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