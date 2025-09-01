import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00E5FF', // Vibrant Cyan
    },
    secondary: {
      main: '#B39DDB', // Soft Lavender
    },
    background: {
      default: '#0A1929', // Deep Navy
      paper: 'rgba(10, 25, 41, 0.7)', // Translucent Paper for Glass Effect
    },
    text: {
      primary: '#E0E0E0',
      secondary: '#B0C4DE',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 500 },
    button: {
      textTransform: 'none',
      fontWeight: 'bold',
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backdropFilter: 'blur(10px)',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderWidth: '1px',
          borderStyle: 'solid',
        },
      },
    },
  },
});