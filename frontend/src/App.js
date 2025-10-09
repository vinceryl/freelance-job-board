import React, { useContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// --- THEME IMPORTS ---
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme'; // Import your custom theme

// --- LAYOUT AND PAGE IMPORTS ---
import { Container, Box } from '@mui/material';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ClientDashboardPage from './pages/ClientDashboardPage';
import FreelancerDashboardPage from './pages/FreelancerDashboardPage';
import JobDetailsPage from './pages/JobDetailsPage';
import JobApplicationsPage from './pages/JobApplicationsPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  const { user } = useContext(AuthContext);

  return (
    // Apply the theme to the entire application
    <ThemeProvider theme={theme}>
      {/* Reset default browser CSS for consistency */}
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <Container component="main" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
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
              <Route 
                path="/jobs/:jobId/applications" 
                element={user && user.userType === 'client' ? <JobApplicationsPage /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/profile" 
                element={user ? <ProfilePage /> : <Navigate to="/login" />} 
              />
            </Routes>
          </Container>
          <Footer />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;