import React from 'react';
import MyApplications from '../components/MyApplications';
import { Typography, Divider } from '@mui/material'; // Import MUI components

function FreelancerDashboardPage() {
  return (
    <div>
      <Typography variant="h4" gutterBottom>Freelancer Dashboard</Typography>
      <Divider sx={{ mb: 3 }} /> {/* Adds a dividing line */}
      <MyApplications />
    </div>
  );
}

export default FreelancerDashboardPage;