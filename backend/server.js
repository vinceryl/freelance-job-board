const express = require('express');
const db = require('./db'); // Import the database connection

const app = express();
const port = 3001;
const cors = require('cors');
app.use(cors());

app.use(express.json());

app.use('/uploads', express.static('uploads'));

// Import the authentication routes
const authRoutes = require('./routes/auth');
// Use the auth routes for any URL that starts with /api/auth
app.use('/api/auth', authRoutes);

// Import the job routes
const jobRoutes = require('./routes/jobs');
// Use the job routes for any URL that starts with /api/jobs
app.use('/api/jobs', jobRoutes);

// Import the application routes
const applicationRoutes = require('./routes/applications');
// Use the application routes for any URL that starts with /api/applications
app.use('/api/applications', applicationRoutes);

// Import the profile routes
const profileRoutes = require('./routes/profiles');
// Use the profile routes for any URL that starts with /api/profiles
app.use('/api/profiles', profileRoutes);


// This is the root route
app.get('/', (req, res) => {
  res.send('Freelance Job Board API is running!');
});

// Start the server and test the database connection
app.listen(port, async () => {
  // --- CORRECTION STARTS HERE ---
  try {
    // Try to get a connection from the pool to test the credentials
    const connection = await db.getConnection();
    console.log('Successfully connected to the database.');
    connection.release(); // Release the connection back to the pool
  } catch (err) { // Added the opening brace here
    // If there's an error, this code will run and print it
    console.error('Error connecting to the database:', err);
  } // Removed the extra closing brace from here
  // --- CORRECTION ENDS HERE ---
  console.log(`Server listening on port ${port}`);
});

module.exports = app; 