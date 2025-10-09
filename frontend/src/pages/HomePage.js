import React, { useState } from 'react';
import JobList from '../components/JobList';
import Hero from '../components/Hero'; // Import your new Hero component

function HomePage() {
    // The state for the search query remains here, in the parent component
    const [searchQuery, setSearchQuery] = useState('');

    // The handler function will be passed down to the Hero, which then passes it to JobSearch
    const handleSearch = (query) => {
        setSearchQuery(query);
    };

    return (
        <div>
            {/* Render the Hero component at the top of the page */}
            <Hero onSearch={handleSearch} />

            {/* The JobList remains below, receiving the search query */}
            <JobList searchQuery={searchQuery} />
        </div>
    );
}

export default HomePage;