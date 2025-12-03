import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  IconButton,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { clearUserSession } from '../utils/auth';
import MenuIcon from '@mui/icons-material/Menu';

function Navbar({ isAuthenticated, userRole, setIsAuthenticated, setUserRole, onMenuClick }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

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
          SMU Community
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {isAuthenticated ? (
            <>
              {!isMobile && (
                <>
                  <Button color="inherit" onClick={() => navigate('/home')}>
                    Home
                  </Button>
                  {userRole === 'admin' && (
                    <Button color="inherit" onClick={() => navigate('/dashboard')}>
                      Package management
                    </Button>
                  )}
                </>
              )}
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
              {isMobile && (
                <IconButton 
                  edge="end" 
                  color="inherit" 
                  aria-label="menu"
                  onClick={onMenuClick}
                  sx={{ ml: 1 }}
                >
                  <MenuIcon />
                </IconButton>
              )}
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