import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

// This component receives a function 'onSearch' from its parent
function JobSearch({ onSearch }) {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = () => {
        // When the button is clicked, call the parent's onSearch function with the current term
        onSearch(searchTerm);
    };

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 1 }}>
            <TextField
                label="Search by keyword (e.g., 'React', 'Design')"
                variant="outlined"
                fullWidth
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()} // Allow searching with Enter key
            />
            <Button 
                variant="contained" 
                onClick={handleSearch} 
                startIcon={<SearchIcon />}
                sx={{ py: '15px' }} // Make button taller
            >
                Search
            </Button>
        </Box>
    );
}

export default JobSearch;