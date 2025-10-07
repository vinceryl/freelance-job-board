import React, { useContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// Import the MUI Container component for layout
import { Container } from '@mui/material';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ClientDashboardPage from './pages/ClientDashboardPage';
import FreelancerDashboardPage from './pages/FreelancerDashboardPage';
import JobDetailsPage from './pages/JobDetailsPage';

// --- NEW CODE STARTS HERE ---
// Import the new page for viewing applications
import JobApplicationsPage from './pages/JobApplicationsPage';
// --- NEW CODE ENDS HERE ---


function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      {/* The Navbar is outside the container so it spans the full width */}
      <Navbar />
      {/* The Container centers our content and adds padding */}
      <Container sx={{ mt: 4 }}> {/* mt: 4 adds margin-top */}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/jobs/:jobId" element={<JobDetailsPage />} />

          {/* Protected Routes */}
          <Route 
            path="/dashboard/client" 
            element={user && user.userType === 'client' ? <ClientDashboardPage /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/dashboard/freelancer" 
            element={user && user.userType === 'freelancer' ? <FreelancerDashboardPage /> : <Navigate to="/login" />} 
          />
          
          {/* --- NEW CODE STARTS HERE --- */}
          {/* Add the new route for viewing applications */}
          <Route 
            path="/jobs/:jobId/applications" 
            element={user && user.userType === 'client' ? <JobApplicationsPage /> : <Navigate to="/login" />} 
          />
          {/* --- NEW CODE ENDS HERE --- */}

        </Routes>
      </Container>
    </Router>
  );
}

export default App;