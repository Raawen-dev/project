import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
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
  
  if (requiredRole && requiredRole !== children.props.userRole) {
    // Redirect to home if role doesn't match
    return <Navigate to="/home" replace />;
  }
  
  return children;
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for user data using our utility
    const userData = getUserSession();
    if (userData) {
      setIsAuthenticated(true);
      setUserRole(userData.role);
    }
    setLoading(false);
  }, []);

  // Don't render anything while checking authentication
  if (loading) {
    return null;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Navbar 
          isAuthenticated={isAuthenticated} 
          userRole={userRole} 
          setIsAuthenticated={setIsAuthenticated}
          setUserRole={setUserRole}
        />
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
                <Home userRole={userRole} />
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
          
          {/* Default route */}
          <Route path="/" element={<Navigate to={isAuthenticated ? "/home" : "/login"} replace />} />
          
          {/* Catch all - redirect to home or login */}
          <Route path="*" element={<Navigate to={isAuthenticated ? "/home" : "/login"} replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
