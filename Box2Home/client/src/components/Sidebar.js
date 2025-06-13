import React from 'react';
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  Divider,
  Typography,
  IconButton,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import InventoryIcon from '@mui/icons-material/Inventory';
import HomeIcon from '@mui/icons-material/Home';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CloseIcon from '@mui/icons-material/Close';

const Sidebar = ({ open, onClose, userRole, isMobile }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'));
  
  const drawerWidth = 240;
  
  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile && onClose) {
      onClose();
    }
  };

  const sidebarContent = (
    <Box sx={{ overflow: 'auto', mt: isMobile ? 0 : 2 }}>
      {isMobile && (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}
      
      <Typography 
        variant="h6" 
        sx={{ px: 2, py: 1, fontWeight: 'bold', color: 'primary.main' }}
      >
        Navigation
      </Typography>
      <Divider />
      <List>
        <ListItem button onClick={() => handleNavigation('/home')}>
          <ListItemIcon>
            <HomeIcon color="primary" />
          </ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
        
        {userRole === 'admin' && (
          <ListItem button onClick={() => handleNavigation('/dashboard')}>
            <ListItemIcon>
              <DashboardIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>
        )}
      </List>
      <Divider />
      <Typography variant="subtitle2" sx={{ px: 2, py: 1, color: 'text.secondary' }}>
        MANAGEMENT
      </Typography>
      <List>
        {userRole === 'admin' && (
          <ListItem button onClick={() => handleNavigation('/users')}>
            <ListItemIcon>
              <PersonIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Users" />
          </ListItem>
        )}
        
        <ListItem button onClick={() => handleNavigation('/packages')}>
          <ListItemIcon>
            <InventoryIcon color="primary" />
          </ListItemIcon>
          <ListItemText primary="Packages" />
        </ListItem>
        
        {userRole === 'admin' && (
          <ListItem button onClick={() => handleNavigation('/drivers')}>
            <ListItemIcon>
              <LocalShippingIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Drivers" />
          </ListItem>
        )}
      </List>
    </Box>
  );

  // For mobile, use temporary drawer that can be dismissed
  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        anchor="right"
        open={open}
        onClose={onClose}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile
        }}
        sx={{
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    );
  }

  // For desktop, use permanent drawer
  return (
    <Drawer
      variant="permanent"
      anchor="right"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        display: { xs: 'none', md: 'block' }, // Only show on medium screens and up
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          top: '64px', // height of AppBar
          height: 'calc(100% - 64px)',
        },
      }}
    >
      {sidebarContent}
    </Drawer>
  );
};

export default Sidebar; 