/**
 * Authentication utility functions
 */

// Save user data to localStorage
export const setUserSession = (userData) => {
  localStorage.setItem('user', JSON.stringify(userData));
};

// Get user data from localStorage
export const getUserSession = () => {
  try {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  } catch (error) {
    clearUserSession();
    return null;
  }
};

// Clear user data from localStorage
export const clearUserSession = () => {
  localStorage.removeItem('user');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return getUserSession() !== null;
};

// Check if user has a specific role
export const hasRole = (role) => {
  const user = getUserSession();
  return user && user.role === role;
};

// Get user role
export const getUserRole = () => {
  const user = getUserSession();
  return user ? user.role : null;
}; 