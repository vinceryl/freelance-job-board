import React from 'react';
import { Paper, Typography, Divider } from '@mui/material';
import UpdateClientProfile from '../components/UpdateClientProfile'; // We can reuse this
import UpdateUsernameForm from '../components/UpdateUsernameForm'; // A new component
import ChangePasswordForm from '../components/ChangePasswordForm'; // A new component
import { AuthContext } from '../context/AuthContext'; // To check user type

function ProfilePage() {
    const { user } = React.useContext(AuthContext);

    return (
        <Paper sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom>My Profile</Typography>
            <Divider sx={{ mb: 3 }} />

            {/* Show the appropriate profile form based on user type */}
            {user && user.userType === 'client' && <UpdateClientProfile />}

            <Divider sx={{ my: 4 }} />

            <UpdateUsernameForm />

            <Divider sx={{ my: 4 }} />
            
            <ChangePasswordForm />
        </Paper>
    );
}

export default ProfilePage;