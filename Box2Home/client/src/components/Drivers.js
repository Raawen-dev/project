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
  IconButton,
  Tooltip,
  TablePagination,
  MenuItem,
  Grid,
  CircularProgress,
  Switch,
  FormControlLabel,
  Chip,
  Autocomplete,
  Tabs,
  Tab,
  Divider,
  Alert
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PersonIcon from '@mui/icons-material/Person';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

// TabPanel component for tabbed content
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`driver-tabpanel-${index}`}
      aria-labelledby={`driver-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ py: 2 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function Drivers({ userRole }) {
  const navigate = useNavigate();
  const [drivers, setDrivers] = useState([]);
  const [regularUsers, setRegularUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [createSuccess, setCreateSuccess] = useState(false);
  
  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalDrivers, setTotalDrivers] = useState(0);
  
  // Form state for existing driver
  const [formData, setFormData] = useState({
    vehicleType: '',
    licenseNumber: '',
    phoneNumber: '',
    isAvailable: true
  });

  // Form state for new driver
  const [newDriverData, setNewDriverData] = useState({
    username: '',
    email: '',
    password: '',
    vehicleType: '',
    licenseNumber: '',
    phoneNumber: '',
    isAvailable: true
  });

  // Ensure only admins can access this page
  useEffect(() => {
    if (userRole !== 'admin') {
      navigate('/home');
    }
  }, [userRole, navigate]);

  useEffect(() => {
    fetchDrivers();
    fetchRegularUsers();
  }, [page, rowsPerPage]);

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/users`, {
        params: {
          page: page + 1,
          limit: rowsPerPage,
          role: 'driver'
        }
      });
      
      console.log('Drivers response:', response.data);
      setDrivers(response.data.users || []);
      setTotalDrivers(response.data.total || 0);
      setError('');
    } catch (err) {
      console.error('Failed to fetch drivers:', err);
      setError('Failed to fetch drivers: ' + (err.response?.data?.message || err.message));
      setDrivers([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchRegularUsers = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/users`, {
        params: {
          role: 'user',
          limit: 100 // Get a larger list for selection
        }
      });
      setRegularUsers(response.data.users || []);
    } catch (err) {
      console.error('Failed to fetch regular users:', err);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    // Reset error
    setError('');
    setCreateSuccess(false);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  const handleNewDriverChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setNewDriverData({
      ...newDriverData,
      [e.target.name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedDriver) {
        // Update driver
        await axios.put(`http://localhost:5000/api/users/${selectedDriver._id}`, {
          ...formData,
          role: 'driver' // Ensure role stays as driver
        });
      }
      setDialogOpen(false);
      resetForm();
      fetchDrivers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save driver');
    }
  };

  const handleEdit = (driver) => {
    setSelectedDriver(driver);
    setFormData({
      vehicleType: driver.vehicleType || '',
      licenseNumber: driver.licenseNumber || '',
      phoneNumber: driver.phoneNumber || '',
      isAvailable: driver.isAvailable !== false // default to true if undefined
    });
    setDialogOpen(true);
  };

  const handleDeleteDriver = async () => {
    try {
      // Just change role back to user, not deleting the user account
      await axios.put(`http://localhost:5000/api/users/${selectedDriver._id}`, {
        role: 'user',
        vehicleType: null,
        licenseNumber: null,
        phoneNumber: null,
        isAvailable: null
      });
      setConfirmDialogOpen(false);
      setSelectedDriver(null);
      fetchDrivers();
      fetchRegularUsers();
    } catch (err) {
      setError('Failed to remove driver role');
    }
  };

  const handleAssignDriver = async () => {
    if (!selectedUser) return;
    
    try {
      await axios.put(`http://localhost:5000/api/users/${selectedUser._id}`, {
        ...formData,
        role: 'driver'
      });
      setAssignDialogOpen(false);
      resetForm();
      setSelectedUser(null);
      fetchDrivers();
      fetchRegularUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign driver');
    }
  };

  const handleCreateNewDriver = async () => {
    // Validate required fields
    if (!newDriverData.username || !newDriverData.email || !newDriverData.password) {
      setError('Username, email, and password are required');
      return;
    }

    try {
      // First create the user
      const response = await axios.post('http://localhost:5000/api/users', {
        username: newDriverData.username,
        email: newDriverData.email,
        password: newDriverData.password,
        role: 'driver',
        vehicleType: newDriverData.vehicleType,
        licenseNumber: newDriverData.licenseNumber,
        phoneNumber: newDriverData.phoneNumber,
        isAvailable: newDriverData.isAvailable
      });

      // Show success message
      setCreateSuccess(true);
      
      // Reset form
      setNewDriverData({
        username: '',
        email: '',
        password: '',
        vehicleType: '',
        licenseNumber: '',
        phoneNumber: '',
        isAvailable: true
      });
      
      // Refresh the drivers list
      fetchDrivers();
      
      // Clear any errors
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create new driver');
    }
  };

  const openAssignDialog = () => {
    resetForm();
    setSelectedUser(null);
    resetNewDriverForm();
    setTabValue(0);
    setError('');
    setCreateSuccess(false);
    setAssignDialogOpen(true);
  };
  
  const openDeleteConfirmDialog = (driver) => {
    setSelectedDriver(driver);
    setConfirmDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      vehicleType: '',
      licenseNumber: '',
      phoneNumber: '',
      isAvailable: true
    });
  };

  const resetNewDriverForm = () => {
    setNewDriverData({
      username: '',
      email: '',
      password: '',
      vehicleType: '',
      licenseNumber: '',
      phoneNumber: '',
      isAvailable: true
    });
  };

  // Format date function with error handling
  const formatDate = (dateString) => {
    try {
      if (!dateString) return 'N/A';
      return new Date(dateString).toLocaleDateString();
    } catch (e) {
      console.error('Date formatting error:', e);
      return 'Invalid date';
    }
  };

  return (
    <Container maxWidth={false} sx={{ mr: '240px', px: 3 }}>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Drivers Management
        </Typography>
        <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" component="h2">
              Driver List
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={openAssignDialog}
            >
              Assign New Driver
            </Button>
          </Box>
          
          {error && (
            <Typography color="error" gutterBottom>
              {error}
            </Typography>
          )}

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Username</TableCell>
                  <TableCell>Vehicle Type</TableCell>
                  <TableCell>License Number</TableCell>
                  <TableCell>Phone Number</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Added On</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                        <CircularProgress />
                      </Box>
                    </TableCell>
                  </TableRow>
                ) : drivers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      {error ? (
                        <Typography color="error">{error}</Typography>
                      ) : (
                        "No drivers found. Assign users as drivers to see them here."
                      )}
                    </TableCell>
                  </TableRow>
                ) : (
                  drivers.map((driver) => (
                    <TableRow key={driver._id}>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <LocalShippingIcon sx={{ mr: 1, color: 'primary.main' }} />
                          {driver.username}
                        </Box>
                      </TableCell>
                      <TableCell>{driver.vehicleType || 'Not specified'}</TableCell>
                      <TableCell>{driver.licenseNumber || 'Not specified'}</TableCell>
                      <TableCell>{driver.phoneNumber || 'Not specified'}</TableCell>
                      <TableCell>
                        <Chip 
                          label={driver.isAvailable ? "Available" : "Unavailable"} 
                          color={driver.isAvailable ? "success" : "error"}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        {formatDate(driver.updatedAt || driver.createdAt)}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                          <Tooltip title="Edit Driver">
                            <IconButton color="primary" onClick={() => handleEdit(driver)}>
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Remove Driver Role">
                            <IconButton color="error" onClick={() => openDeleteConfirmDialog(driver)}>
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
          
          <TablePagination
            component="div"
            count={totalDrivers}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Paper>
      </Box>

      {/* Edit Driver Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Edit Driver: {selectedDriver?.username}
        </DialogTitle>
        <DialogContent dividers>
          <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  name="vehicleType"
                  fullWidth
                  label="Vehicle Type"
                  value={formData.vehicleType}
                  onChange={handleChange}
                  placeholder="e.g. Car, Van, Truck"
                  autoFocus
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="licenseNumber"
                  fullWidth
                  label="License Number"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  name="phoneNumber"
                  fullWidth
                  label="Phone Number"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.isAvailable}
                      onChange={handleChange}
                      name="isAvailable"
                      color="primary"
                    />
                  }
                  label="Available for Deliveries"
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Assign Driver Dialog with Tabs */}
      <Dialog open={assignDialogOpen} onClose={() => setAssignDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          Assign New Driver
        </DialogTitle>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="driver assignment tabs">
            <Tab label="Assign Existing User" icon={<PersonIcon />} iconPosition="start" />
            <Tab label="Create New Driver" icon={<PersonAddIcon />} iconPosition="start" />
          </Tabs>
        </Box>
        <DialogContent dividers>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {createSuccess && (
            <Alert severity="success" sx={{ mb: 2 }}>
              New driver successfully created!
            </Alert>
          )}
          
          <TabPanel value={tabValue} index={0}>
            <Box component="form" noValidate>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Autocomplete
                    options={regularUsers}
                    getOptionLabel={(option) => `${option.username} (${option.email})`}
                    onChange={(e, newValue) => setSelectedUser(newValue)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        label="Select User"
                        required
                      />
                    )}
                    renderOption={(props, option) => (
                      <Box component="li" {...props}>
                        <PersonIcon sx={{ mr: 1, fontSize: '1rem', color: 'primary.main' }} />
                        {option.username} ({option.email})
                      </Box>
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Driver Information
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="vehicleType"
                    fullWidth
                    label="Vehicle Type"
                    value={formData.vehicleType}
                    onChange={handleChange}
                    placeholder="e.g. Car, Van, Truck"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="licenseNumber"
                    fullWidth
                    label="License Number"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="phoneNumber"
                    fullWidth
                    label="Phone Number"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={formData.isAvailable}
                        onChange={handleChange}
                        name="isAvailable"
                        color="primary"
                      />
                    }
                    label="Available for Deliveries"
                  />
                </Grid>
              </Grid>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box component="form" noValidate>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Account Information
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    name="username"
                    fullWidth
                    label="Username"
                    value={newDriverData.username}
                    onChange={handleNewDriverChange}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    name="email"
                    fullWidth
                    label="Email"
                    type="email"
                    value={newDriverData.email}
                    onChange={handleNewDriverChange}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="password"
                    fullWidth
                    label="Password"
                    type="password"
                    value={newDriverData.password}
                    onChange={handleNewDriverChange}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Driver Information
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    name="vehicleType"
                    fullWidth
                    label="Vehicle Type"
                    value={newDriverData.vehicleType}
                    onChange={handleNewDriverChange}
                    placeholder="e.g. Car, Van, Truck"
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    name="licenseNumber"
                    fullWidth
                    label="License Number"
                    value={newDriverData.licenseNumber}
                    onChange={handleNewDriverChange}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    name="phoneNumber"
                    fullWidth
                    label="Phone Number"
                    value={newDriverData.phoneNumber}
                    onChange={handleNewDriverChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={newDriverData.isAvailable}
                        onChange={handleNewDriverChange}
                        name="isAvailable"
                        color="primary"
                      />
                    }
                    label="Available for Deliveries"
                  />
                </Grid>
              </Grid>
            </Box>
          </TabPanel>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignDialogOpen(false)}>Cancel</Button>
          {tabValue === 0 ? (
            <Button 
              onClick={handleAssignDriver} 
              variant="contained" 
              color="primary"
              disabled={!selectedUser}
            >
              Assign as Driver
            </Button>
          ) : (
            <Button 
              onClick={handleCreateNewDriver} 
              variant="contained" 
              color="primary"
              startIcon={<PersonAddIcon />}
            >
              Create New Driver
            </Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Remove Driver Role Confirmation Dialog */}
      <Dialog
        open={confirmDialogOpen}
        onClose={() => setConfirmDialogOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          Remove Driver Role
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to remove the driver role from "{selectedDriver?.username}"? 
            They will be converted back to a regular user and all driver information will be removed.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteDriver} variant="contained" color="error" autoFocus>
            Remove Driver Role
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Drivers; 