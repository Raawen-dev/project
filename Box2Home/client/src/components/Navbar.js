import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Avatar } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { clearUserSession } from '../utils/auth';

function Navbar({ isAuthenticated, userRole, setIsAuthenticated, setUserRole }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear all user-related data from localStorage using our utility
    clearUserSession();
    
    // Reset authentication state
    setIsAuthenticated(false);
    setUserRole('');
    
    // Redirect to login page
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Box2HOME
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {isAuthenticated ? (
            <>
             
              <Button color="inherit" onClick={() => navigate('/home')}>
                Home
              </Button>
              {userRole === 'admin' && (
                <Button color="inherit" onClick={() => navigate('/dashboard')}>
                  Dashboard
                </Button>
              )}
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate('/register')}>
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar; 