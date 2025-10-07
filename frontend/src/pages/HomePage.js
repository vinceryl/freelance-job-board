import React, { useState } from 'react';
import JobList from '../components/JobList';
import JobSearch from '../components/JobSearch'; // Import the new search component

function HomePage() {
    // Create state to hold the current search query
    const [searchQuery, setSearchQuery] = useState('');

    // This function will be passed to the JobSearch component
    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    return (
        <div>
            {/* Render the search bar and pass the handler function */}
            <JobSearch onSearch={handleSearch} />

            {/* Pass the current search query down to the JobList component */}
            <JobList searchQuery={searchQuery} />
        </div>
    );
}

export default HomePage;