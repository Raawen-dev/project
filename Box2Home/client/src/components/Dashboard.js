import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Grid,
  IconButton,
  Tooltip,
  FormControl,
  InputLabel,
  Select,
  Chip,
  CircularProgress
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import InventoryIcon from '@mui/icons-material/Inventory';
import InfoIcon from '@mui/icons-material/Info';
import EditIcon from '@mui/icons-material/Edit';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';

function Dashboard({ userRole }) {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [availableDrivers, setAvailableDrivers] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [driverDialogOpen, setDriverDialogOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState('');
  const [loadingDrivers, setLoadingDrivers] = useState(false);
  const [searchParams, setSearchParams] = useState({
    status: '',
    startDate: null,
    endDate: null
  });

  useEffect(() => {
    fetchPackages();
    fetchAvailableDrivers();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/packages/admin');
      setPackages(response.data);
    } catch (err) {
      console.error('Failed to fetch packages:', err);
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

  const handleStatusChange = async (packageId, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/packages/${packageId}/status`, {
        status: newStatus
      });
      fetchPackages();
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleDelete = async (packageId) => {
    try {
      await axios.delete(`http://localhost:5000/api/packages/${packageId}`);
      fetchPackages();
    } catch (err) {
      console.error('Failed to delete package:', err);
    }
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/packages/search', {
        params: {
          status: searchParams.status,
          startDate: searchParams.startDate?.toISOString(),
          endDate: searchParams.endDate?.toISOString()
        }
      });
      setPackages(response.data);
    } catch (err) {
      console.error('Failed to search packages:', err);
    }
  };

  const handleShowPackage = (packageId) => {
    navigate(`/package/${packageId}/products`);
  };

  const handleOpenDriverDialog = (pkg) => {
    setSelectedPackage(pkg);
    setSelectedDriver(pkg.driver?._id || '');
    setDriverDialogOpen(true);
  };

  const handleDriverChange = (e) => {
    setSelectedDriver(e.target.value);
  };

  const handleAssignDriver = async () => {
    try {
      await axios.put(`http://localhost:5000/api/packages/${selectedPackage._id}/driver`, {
        driverId: selectedDriver || null
      });
      fetchPackages();
      setDriverDialogOpen(false);
    } catch (err) {
      console.error('Failed to assign driver:', err);
    }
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
          Package Management Dashboard
        </Typography>
        <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Package Management Dashboard
          </Typography>
          
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={3}>
              <TextField
                select
                fullWidth
                label="Status"
                value={searchParams.status}
                onChange={(e) => setSearchParams({ ...searchParams, status: e.target.value })}
              >
                <MenuItem value="">All Statuses</MenuItem>
                <MenuItem value="waiting">⏳ Waiting</MenuItem>
                <MenuItem value="confirmed">✓ Confirmed</MenuItem>
                <MenuItem value="picked_up">📦 Picked Up</MenuItem>
                <MenuItem value="in_progress">🚚 In Progress</MenuItem>
                <MenuItem value="delivered">📍 Delivered</MenuItem>
                <MenuItem value="finished">✅ Finished</MenuItem>
                <MenuItem value="cancelled">❌ Cancelled</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Start Date"
                  value={searchParams.startDate}
                  onChange={(date) => setSearchParams({ ...searchParams, startDate: date })}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={3}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="End Date"
                  value={searchParams.endDate}
                  onChange={(date) => setSearchParams({ ...searchParams, endDate: date })}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={3}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={handleSearch}
                sx={{ height: '56px' }}
              >
                Search
              </Button>
            </Grid>
          </Grid>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Created By</TableCell>
                  <TableCell>Products</TableCell>
                  <TableCell>Weight</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Driver</TableCell>
                  <TableCell>Created At</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {packages.map((pkg) => (
                  <TableRow key={pkg._id}>
                    <TableCell>{pkg.name}</TableCell>
                    <TableCell>{pkg.createdBy?.username}</TableCell>
                    <TableCell>{pkg.numberOfProducts}</TableCell>
                    <TableCell>{pkg.weight} kg</TableCell>
                    <TableCell>
                      <FormControl fullWidth size="small">
                        <Select
                          value={pkg.status}
                          onChange={(e) => handleStatusChange(pkg._id, e.target.value)}
                          displayEmpty
                          variant="outlined"
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 300
                              }
                            }
                          }}
                        >
                          <MenuItem value="waiting">⏳ Waiting</MenuItem>
                          <MenuItem value="confirmed">✓ Confirmed</MenuItem>
                          <MenuItem value="picked_up">📦 Picked Up</MenuItem>
                          <MenuItem value="in_progress">🚚 In Progress</MenuItem>
                          <MenuItem value="delivered">📍 Delivered</MenuItem>
                          <MenuItem value="finished">✅ Finished</MenuItem>
                          <MenuItem value="cancelled">❌ Cancelled</MenuItem>
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell>
                      {pkg.driver ? (
                        <Chip
                          icon={<LocalShippingIcon />}
                          label={pkg.driver.username}
                          size="small"
                          color="primary"
                          variant="outlined"
                          onClick={() => handleOpenDriverDialog(pkg)}
                        />
                      ) : (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<AssignmentTurnedInIcon />}
                          onClick={() => handleOpenDriverDialog(pkg)}
                        >
                          Assign
                        </Button>
                      )}
                    </TableCell>
                    <TableCell>
                      {new Date(pkg.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Tooltip title="View Details">
                          <IconButton 
                            color="primary"
                            onClick={() => {
                              setSelectedPackage(pkg);
                              setDialogOpen(true);
                            }}
                          >
                            <InfoIcon />
                          </IconButton>
                        </Tooltip>
                        
                        <Tooltip title="Show Products">
                          <IconButton 
                            color="secondary"
                            onClick={() => handleShowPackage(pkg._id)}
                          >
                            <InventoryIcon />
                          </IconButton>
                        </Tooltip>
                        
                        <Tooltip title="Edit Status">
                          <IconButton 
                            color="warning"
                            onClick={() => {
                              setSelectedPackage(pkg);
                              setDialogOpen(true);
                            }}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        
                        <Tooltip title="Delete Package">
                          <IconButton 
                            color="error"
                            onClick={() => handleDelete(pkg._id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      {/* Package Details Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        {selectedPackage && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <InfoIcon sx={{ mr: 1 }} />
                Package Details
              </Box>
            </DialogTitle>
            <DialogContent dividers>
              <Box sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>{selectedPackage.name}</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body1"><strong>Created by:</strong> {selectedPackage.createdBy?.username}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body1"><strong>Products:</strong> {selectedPackage.numberOfProducts}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body1"><strong>Weight:</strong> {selectedPackage.weight} kg</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, mb: 2 }}>
                      <Typography variant="body1" sx={{ mr: 2 }}>
                        <strong>Status:</strong>
                      </Typography>
                      <FormControl sx={{ minWidth: 200 }} size="small">
                        <Select
                          value={selectedPackage.status}
                          onChange={(e) => {
                            handleStatusChange(selectedPackage._id, e.target.value);
                            setSelectedPackage({
                              ...selectedPackage,
                              status: e.target.value
                            });
                          }}
                          displayEmpty
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 300
                              }
                            }
                          }}
                        >
                          <MenuItem value="waiting">⏳ Waiting</MenuItem>
                          <MenuItem value="confirmed">✓ Confirmed</MenuItem>
                          <MenuItem value="picked_up">📦 Picked Up</MenuItem>
                          <MenuItem value="in_progress">🚚 In Progress</MenuItem>
                          <MenuItem value="delivered">📍 Delivered</MenuItem>
                          <MenuItem value="finished">✅ Finished</MenuItem>
                          <MenuItem value="cancelled">❌ Cancelled</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body1">
                      <strong>Driver:</strong> {selectedPackage.driver ? selectedPackage.driver.username : 'Not assigned'}
                      {selectedPackage.driver && (
                        <Typography variant="body2" color="text.secondary">
                          {selectedPackage.driver.vehicleType && `Vehicle: ${selectedPackage.driver.vehicleType}`}
                          {selectedPackage.driver.phoneNumber && ` | Phone: ${selectedPackage.driver.phoneNumber}`}
                        </Typography>
                      )}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body1">
                      <strong>Created at:</strong> {new Date(selectedPackage.createdAt).toLocaleString()}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button 
                startIcon={<LocalShippingIcon />}
                onClick={() => {
                  setDialogOpen(false);
                  handleOpenDriverDialog(selectedPackage);
                }} 
                color="secondary"
                variant="outlined"
              >
                {selectedPackage.driver ? 'Change Driver' : 'Assign Driver'}
              </Button>
              <Button 
                startIcon={<InventoryIcon />} 
                onClick={() => handleShowPackage(selectedPackage._id)} 
                color="primary"
                variant="contained"
              >
                Manage Products
              </Button>
              <Button onClick={() => setDialogOpen(false)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Assign Driver Dialog */}
      <Dialog open={driverDialogOpen} onClose={() => setDriverDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <LocalShippingIcon sx={{ mr: 1 }} />
            {selectedPackage && (selectedPackage.driver ? 'Change Driver' : 'Assign Driver')}
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {selectedPackage && (
            <Box sx={{ p: 1 }}>
              <Typography variant="subtitle1" gutterBottom>
                Package: {selectedPackage.name}
              </Typography>
              <FormControl fullWidth sx={{ mt: 2 }}>
                <InputLabel id="assign-driver-label">Driver</InputLabel>
                <Select
                  labelId="assign-driver-label"
                  value={selectedDriver}
                  onChange={handleDriverChange}
                  label="Driver"
                  disabled={loadingDrivers}
                  startAdornment={
                    loadingDrivers ? (
                      <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                    ) : null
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
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDriverDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleAssignDriver} variant="contained" color="primary">
            Assign
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Dashboard; 