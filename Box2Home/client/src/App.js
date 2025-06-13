import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import Welcome from './components/Welcome';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProductList from './components/ProductList';
import Users from './components/Users';
import Drivers from './components/Drivers';
import { getUserSession } from './utils/auth';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#ffffff',
    },
  },
});

// Protected route component
function ProtectedRoute({ children, isAuthenticated, requiredRole = null }) {
  const location = useLocation();
  
  if (!isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  if (requiredRole && requiredRole !== children.props.userRole && children.props.userRole !== undefined) {
    // Redirect to home if role doesn't match (only if component expects userRole)
    return <Navigate to="/home" replace />;
  }
  
  return children;
}

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    // Check for user data using our utility
    const userData = getUserSession();
    if (userData) {
      setIsAuthenticated(true);
      setUserRole(userData.role);
    }
    setLoading(false);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Don't render anything while checking authentication
  if (loading) {
    return null;
  }

  return (
    <>
      <Navbar 
        isAuthenticated={isAuthenticated} 
        userRole={userRole} 
        setIsAuthenticated={setIsAuthenticated}
        setUserRole={setUserRole}
        onMenuClick={handleDrawerToggle}
      />
      <Box sx={{ display: 'flex' }}>
        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1, 
            p: 1,
            width: '100%',
            marginRight: { xs: 0, md: '240px' } // Add margin only on desktop
          }}
        >
          <Routes>
            {/* Public routes */}
            <Route 
              path="/login" 
              element={
                isAuthenticated ? 
                  <Navigate to="/home" replace /> : 
                  <Login setIsAuthenticated={setIsAuthenticated} setUserRole={setUserRole} />
              } 
            />
            <Route 
              path="/register" 
              element={
                isAuthenticated ? 
                  <Navigate to="/home" replace /> : 
                  <Register />
              } 
            />
            
            {/* Protected routes */}
            <Route
              path="/home"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Welcome userRole={userRole} />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="admin">
                  <Dashboard userRole={userRole} />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/package/:packageId/products"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <ProductList userRole={userRole} />
                </ProtectedRoute>
              }
            />
            
            {/* Sidebar Routes */}
            <Route
              path="/packages"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Home userRole={userRole} />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/users"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="admin">
                  <Users userRole={userRole} />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/drivers"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="admin">
                  <Drivers userRole={userRole} />
                </ProtectedRoute>
              }
            />
            
            {/* Default route */}
            <Route path="/" element={<Navigate to={isAuthenticated ? "/home" : "/login"} replace />} />
            
            {/* Catch all - redirect to home or login */}
            <Route path="*" element={<Navigate to={isAuthenticated ? "/home" : "/login"} replace />} />
          </Routes>
        </Box>
        {isAuthenticated && (
          <Sidebar 
            open={isMobile ? mobileOpen : true}
            onClose={handleDrawerToggle}
            userRole={userRole}
            isMobile={isMobile}
          />
        )}
      </Box>
    </>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
