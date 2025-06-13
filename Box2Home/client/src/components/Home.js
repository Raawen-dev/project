import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  CircularProgress
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

function Home({ userRole }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    numberOfProducts: '',
    weight: '',
    driverId: ''
  });
  const [packages, setPackages] = useState([]);
  const [availableDrivers, setAvailableDrivers] = useState([]);
  const [loadingDrivers, setLoadingDrivers] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPackages();
    fetchAvailableDrivers();
  }, []);

  const fetchPackages = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) return;

      const response = await axios.get(`http://localhost:5000/api/packages/user/${user.id}`);
      setPackages(response.data);
    } catch (err) {
      setError('Failed to fetch packages');
    }
  };

  const fetchAvailableDrivers = async () => {
    try {
      setLoadingDrivers(true);
      const response = await axios.get('http://localhost:5000/api/packages/available-drivers');
      setAvailableDrivers(response.data);
    } catch (err) {
      console.error('Failed to fetch available drivers:', err);
    } finally {
      setLoadingDrivers(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        setError('User not found');
        return;
      }

      await axios.post('http://localhost:5000/api/packages', {
        ...formData,
        userId: user.id,
        driverId: formData.driverId || null
      });
      
      // Reset form
      setFormData({ 
        name: '', 
        numberOfProducts: '', 
        weight: '',
        driverId: ''
      });
      
      fetchPackages();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create package');
    }
  };

  const handleShowPackage = (packageId) => {
    navigate(`/package/${packageId}/products`);
  };

  const getStatusChip = (status) => {
    let color;
    let icon;
    
    switch(status) {
      case 'waiting':
        color = 'default';
        icon = '⏳';
        break;
      case 'confirmed':
        color = 'info';
        icon = '✓';
        break;
      case 'picked_up':
        color = 'warning';
        icon = '📦';
        break;
      case 'in_progress':
        color = 'primary';
        icon = '🚚';
        break;
      case 'delivered':
        color = 'secondary';
        icon = '📍';
        break;
      case 'finished':
        color = 'success';
        icon = '✅';
        break;
      case 'cancelled':
        color = 'error';
        icon = '❌';
        break;
      default:
        color = 'default';
        icon = '⏳';
    }

    const statusLabel = status.replace('_', ' ');
    
    return (
      <Chip 
        label={`${icon} ${statusLabel.charAt(0).toUpperCase() + statusLabel.slice(1)}`}
        color={color}
        size="small"
        sx={{ fontWeight: 500 }}
      />
    );
  };

  return (
    <Container maxWidth={false} sx={{ mr: '240px', px: 3 }}>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
        </Typography>
        <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Submit New Package
          </Typography>
          {error && (
            <Typography color="error" gutterBottom>
              {error}
            </Typography>
          )}
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Package Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Number of Products"
              name="numberOfProducts"
              type="number"
              value={formData.numberOfProducts}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Weight (kg)"
              name="weight"
              type="number"
              value={formData.weight}
              onChange={handleChange}
              margin="normal"
              required
            />
            <FormControl fullWidth margin="normal">
              <InputLabel id="driver-select-label">Assign Driver (Optional)</InputLabel>
              <Select
                labelId="driver-select-label"
                id="driver-select"
                name="driverId"
                value={formData.driverId}
                onChange={handleChange}
                label="Assign Driver (Optional)"
                disabled={loadingDrivers}
                startAdornment={
                  loadingDrivers ? (
                    <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                  ) : (
                    <LocalShippingIcon color="primary" sx={{ mr: 1 }} />
                  )
                }
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {availableDrivers.map((driver) => (
                  <MenuItem key={driver._id} value={driver._id}>
                    {driver.username} - {driver.vehicleType || 'No vehicle type'} {driver.phoneNumber ? `- ${driver.phoneNumber}` : ''}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ mt: 2 }}
            >
              Submit Package
            </Button>
          </form>
        </Paper>

        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Your Packages
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Products</TableCell>
                  <TableCell>Weight</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Assigned Driver</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {packages.map((pkg) => (
                  <TableRow key={pkg._id}>
                    <TableCell>{pkg.name}</TableCell>
                    <TableCell>{pkg.numberOfProducts}</TableCell>
                    <TableCell>{pkg.weight} kg</TableCell>
                    <TableCell>{getStatusChip(pkg.status)}</TableCell>
                    <TableCell>
                      {pkg.driver ? (
                        <Chip
                          icon={<LocalShippingIcon />}
                          label={pkg.driver.username}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      ) : (
                        'Not assigned'
                      )}
                    </TableCell>
                    <TableCell>
                      {new Date(pkg.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        onClick={() => handleShowPackage(pkg._id)}
                      >
                        Show Package
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
    </Container>
  );
}

export default Home; 