import 'src/global.css';

import Fab from '@mui/material/Fab';

import { Router } from 'src/routes/sections';

import { useScrollToTop } from 'src/hooks/use-scroll-to-top';

import { ThemeProvider } from 'src/theme/theme-provider';

import { Iconify } from 'src/components/iconify';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Import the CSS for styling

// ----------------------------------------------------------------------

export default function App() {
  useScrollToTop();


  return (
    <ThemeProvider>
        <ToastContainer />
      <Router />
    
    </ThemeProvider>
  );
}
