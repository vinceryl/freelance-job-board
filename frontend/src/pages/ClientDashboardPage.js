import React, { useState } from 'react';
import CreateJobForm from '../components/CreateJobForm';
import ClientJobsList from '../components/ClientJobsList';
import UpdateClientProfile from '../components/UpdateClientProfile'; // Import the new component
import { Typography, Divider } from '@mui/material';

function ClientDashboardPage() {
    const [refreshKey, setRefreshKey] = useState(0);

    // This single function can handle refreshing after ANY action (create job, update profile, etc.)
    const handleDataChange = () => {
        setRefreshKey(prevKey => prevKey + 1);
    };

    return (
        <div>
            <Typography variant="h4" gutterBottom>Client Dashboard</Typography>
            
            {/* Add the profile update form and pass the refresh function */}
            <UpdateClientProfile onProfileUpdate={handleDataChange} />

            <Divider sx={{ my: 4 }} /> {/* A divider for separation */}

            {/* Pass the refresh function to the other components */}
            <CreateJobForm onJobPosted={handleDataChange} />
            <ClientJobsList refreshKey={refreshKey} onJobAction={handleDataChange} />
        </div>
    );
}

export default ClientDashboardPage;