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
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';

function ProductList({ userRole }) {
  const { packageId } = useParams();
  const navigate = useNavigate();
  const [packageData, setPackageData] = useState(null);
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: 1,
    price: 0
  });
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [statusUpdateSuccess, setStatusUpdateSuccess] = useState(false);

  useEffect(() => {
    fetchPackageData();
    fetchProducts();
  }, [packageId]);

  const fetchPackageData = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) return;

      const response = await axios.get(`http://localhost:5000/api/packages/user/${user.id}`);
      const foundPackage = response.data.find(pkg => pkg._id === packageId);
      setPackageData(foundPackage);
    } catch (err) {
      setError('Failed to fetch package data');
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/products/package/${packageId}`);
      setProducts(response.data);
    } catch (err) {
      setError('Failed to fetch products');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/packages/${packageId}/status`, {
        status: newStatus
      });
      setPackageData({
        ...packageData,
        status: newStatus
      });
      setStatusUpdateSuccess(true);
      setTimeout(() => setStatusUpdateSuccess(false), 3000); // Clear success message after 3 seconds
    } catch (err) {
      setError('Failed to update status');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await axios.put(`http://localhost:5000/api/products/${editingProduct._id}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/products', {
          ...formData,
          packageId
        });
      }
      setFormData({ name: '', description: '', quantity: 1, price: 0 });
      setEditingProduct(null);
      setOpenDialog(false);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      quantity: product.quantity,
      price: product.price
    });
    setOpenDialog(true);
  };

  const handleDelete = async (productId) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${productId}`);
      fetchProducts();
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  const openAddDialog = () => {
    setEditingProduct(null);
    setFormData({ name: '', description: '', quantity: 1, price: 0 });
    setOpenDialog(true);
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
        <Button 
          variant="outlined" 
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/home')}
          sx={{ mb: 2 }}
        >
          Back to Packages
        </Button>

        {packageData && (
          <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              Package Details: {packageData.name}
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', mb: 2 }}>
              <Typography>Products: {packageData.numberOfProducts}</Typography>
              <Typography>Weight: {packageData.weight} kg</Typography>
            </Box>
            
            {statusUpdateSuccess && (
              <Box sx={{ mb: 2, mt: 2 }}>
                <Chip label="Status updated successfully!" color="success" />
              </Box>
            )}
            
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 3 }}>
              <Typography sx={{ mr: 2 }}><strong>Status:</strong></Typography>
              <FormControl size="small" sx={{ minWidth: 200 }}>
                <Select
                  value={packageData.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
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
              {packageData.status && (
                <Box sx={{ ml: 2 }}>
                  {getStatusChip(packageData.status)}
                </Box>
              )}
            </Box>
          </Paper>
        )}

        <Paper elevation={3} sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h5" component="h2">
              Products in this Package
            </Typography>
            <Button 
              variant="contained" 
              color="primary"
              onClick={openAddDialog}
            >
              Add Product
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
                  <TableCell>Name</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center">No products added yet</TableCell>
                  </TableRow>
                ) : (
                  products.map((product) => (
                    <TableRow key={product._id}>
                      <TableCell>{product.name}</TableCell>
                      <TableCell>{product.description}</TableCell>
                      <TableCell>{product.quantity}</TableCell>
                      <TableCell>${product.price.toFixed(2)}</TableCell>
                      <TableCell>
                        <IconButton color="primary" onClick={() => handleEdit(product)}>
                          <EditIcon />
                        </IconButton>
                        <IconButton color="error" onClick={() => handleDelete(product._id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Quantity"
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Price"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            margin="normal"
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained" color="primary">
            {editingProduct ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default ProductList; 