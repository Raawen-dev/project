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
  Tooltip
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

function Dashboard({ userRole }) {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchParams, setSearchParams] = useState({
    status: '',
    startDate: null,
    endDate: null
  });

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/packages/admin');
      setPackages(response.data);
    } catch (err) {
      console.error('Failed to fetch packages:', err);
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

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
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
                <MenuItem value="">All</MenuItem>
                <MenuItem value="waiting">Waiting</MenuItem>
                <MenuItem value="in_progress">In Progress</MenuItem>
                <MenuItem value="finished">Finished</MenuItem>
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
                      <TextField
                        select
                        value={pkg.status}
                        onChange={(e) => handleStatusChange(pkg._id, e.target.value)}
                        size="small"
                      >
                        <MenuItem value="waiting">Waiting</MenuItem>
                        <MenuItem value="in_progress">In Progress</MenuItem>
                        <MenuItem value="finished">Finished</MenuItem>
                      </TextField>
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
                  <Grid item xs={6}>
                    <Typography variant="body1"><strong>Status:</strong> {selectedPackage.status}</Typography>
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
    </Container>
  );
}

export default Dashboard; 