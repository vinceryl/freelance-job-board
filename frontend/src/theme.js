import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#00796b', // Deep Teal
        },
        secondary: {
            main: '#ffab00', // Amber
        },
        background: {
            default: '#f4f6f8',
            paper: '#ffffff',
        },
    },
    typography: {
        fontFamily: '"Montserrat", "Roboto", "Helvetica", "Arial", sans-serif',
        h2: { fontWeight: 700 },
        h4: { fontWeight: 700 },
        h5: { fontWeight: 600 },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                contained: {
                    borderRadius: 8,
                    boxShadow: 'none',
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: '0px 4px 12px rgba(0,0,0,0.08)',
                    borderRadius: '12px',
                }
            }
        },
        MuiPaper: {
             styleOverrides: {
                root: {
                    borderRadius: '12px',
                }
            }
        }
    }
});

export default theme;