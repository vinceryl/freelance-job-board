# Freelance Job Board

A full-stack web application that functions as a freelance marketplace, connecting clients with freelancers. This project was built to demonstrate a complete understanding of database normalization, secure API design, and modern frontend development.

## Features

*   **User Authentication:** Secure user registration and login system with JWT (JSON Web Tokens).
*   **Role-Based Access Control:** Distinct user flows for "Clients" and "Freelancers".
*   **Job Management (Clients):** Clients can post, view, manage, and delete their job listings.
*   **Application System (Freelancers):** Freelancers can browse open jobs, view job details, and submit detailed applications with resume uploads.
*   **Dashboards:** Separate, protected dashboards for clients and freelancers to manage their activities.
*   **Profile Management:** Users can update their profile information, including company name, username, and password.
*   **Search Functionality:** Public job board includes a keyword search to filter listings.

## Tech Stack

*   **Frontend:** React, React Router, Material-UI (MUI), Axios
*   **Backend:** Node.js, Express.js
*   **Database:** MySQL
*   **Authentication:** JWT, bcrypt.js for password hashing
*   **File Uploads:** Multer

## Local Setup

1.  **Prerequisites:** Node.js, MySQL Server, and MySQL Workbench must be installed.
2.  **Clone the repository:** `git clone https://github.com/vinceryl/freelance-job-board.git`
3.  **Backend Setup:**
    *   Navigate to the `backend` directory: `cd backend`
    *   Install dependencies: `npm install`
    *   Create a `.env` file and populate it with your database credentials and a `JWT_SECRET`.
    *   Start the backend server: `node server.js`
4.  **Frontend Setup:**
    *   Navigate to the `frontend` directory: `cd frontend`
    *   Install dependencies: `npm install`
    *   Start the frontend development server: `npm start`
5.  The application will be available at `http://localhost:3000`.