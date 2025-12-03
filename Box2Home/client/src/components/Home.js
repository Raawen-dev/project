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
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  // ✅ Liste des catégories
  const categories = [
    'electronics',
    'Mobile Accessories	',
    'Office Supplies Pack',
    'Kitchen Combo Box',
    'food',
    'clothes',
    'Bracelet',
    'it',
    'T-shirt',
    'books'

  ];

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
    const { name, value } = e.target;
    let newErrors = { ...errors };

    if (name === 'numberOfProducts') {
      const intValue = parseInt(value, 10);
      if (value === '' || isNaN(intValue)) {
        newErrors.numberOfProducts = 'Required';
      } else if (intValue < 1 || intValue > 10) {
        newErrors.numberOfProducts = 'Must be between 1 and 10';
      } else {
        delete newErrors.numberOfProducts;
      }
      setFormData({
        ...formData,
        [name]: intValue
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }

    setErrors(newErrors);
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    const number = parseInt(formData.numberOfProducts, 10);
    if (isNaN(number) || number < 1 || number > 10) {
      setErrors({
        ...errors,
        numberOfProducts: 'Must be between 1 and 10'
      });
      return;
    } else {
      setErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors.numberOfProducts;
        return updatedErrors;
      });
    }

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

      setFormData({
        name: '',
        numberOfProducts: '',
        weight: '',
        driverId: ''
      });

      setSuccess('Package created successfully!');
      setErrors({});
      fetchPackages();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create package');
    }
  };

  const handleShowPackage = (packageId) => {
    navigate(`/package/${packageId}/products`);
  };

  const getStatusChip = (status) => {
    let color, icon;
    switch (status) {
      case 'waiting': color = 'default'; icon = '⏳'; break;
      case 'confirmed': color = 'info'; icon = '✓'; break;
      case 'picked_up': color = 'warning'; icon = '📦'; break;
      case 'in_progress': color = 'primary'; icon = '🚚'; break;
      case 'delivered': color = 'secondary'; icon = '📍'; break;
      case 'finished': color = 'success'; icon = '✅'; break;
      case 'cancelled': color = 'error'; icon = '❌'; break;
      default: color = 'default'; icon = '⏳';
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
          {success && (
            <Typography sx={{ color: 'green' }} gutterBottom>
              {success}
            </Typography>
          )}
          <form onSubmit={handleSubmit}>
            {/* ✅ Nouveau champ Select pour la catégorie */}
            <FormControl fullWidth margin="normal" required>
              <InputLabel id="category-label">name</InputLabel>
              <Select
                labelId="category-label"
                id="category"
                name="name"
                value={formData.name}
                onChange={handleChange}
                label="name"
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Number of Products"
              name="numberOfProducts"
              type="number"
              value={formData.numberOfProducts}
              onChange={handleChange}
              margin="normal"
              required
              error={!!errors.numberOfProducts}
              helperText={errors.numberOfProducts}
              inputProps={{ min: 1, max: 10 }}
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
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                {availableDrivers.map((driver) => (
                  <MenuItem key={driver._id} value={driver._id}>
                    {driver.username} - {driver.vehicleType || 'No vehicle'} {driver.phoneNumber ? `- ${driver.phoneNumber}` : ''}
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
