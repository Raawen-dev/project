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
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const Sidebar = ({ open, onClose, userRole, isMobile, onToggle }) => {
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
      
      {/* Toggle Button for Desktop - AMÉLIORÉ */}
      {!isMobile && onToggle && (
        <Box sx={{ 
          position: 'absolute', 
          top: 20, 
          left: -1, 
          zIndex: 1201 
        }}>
          <IconButton 
            onClick={onToggle}
            sx={{
              backgroundColor: theme.palette.primary.main,
              color: 'white',
              width: 56,
              height: 56,
              borderRadius: '50%',
              boxShadow: '0 6px 20px rgba(74, 144, 226, 0.4)',
              border: '3px solid white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              '&:hover': {
                backgroundColor: theme.palette.primary.dark,
                transform: 'translateX(-5px) scale(1.15)',
                boxShadow: '0 8px 25px rgba(74, 144, 226, 0.6)',
              },
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              // Animation de pulsation
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': {
                  boxShadow: '0 6px 20px rgba(74, 144, 226, 0.4)',
                },
                '50%': {
                  boxShadow: '0 6px 20px rgba(74, 144, 226, 0.8)',
                },
                '100%': {
                  boxShadow: '0 6px 20px rgba(74, 144, 226, 0.4)',
                },
              },
            }}
          >
            <ChevronLeftIcon 
              sx={{ 
                fontSize: '2.2rem', 
                fontWeight: 'bold',
                transition: 'transform 0.3s ease',
                // Rotation basée sur l'état open
                transform: open ? 'rotate(0deg)' : 'rotate(180deg)',
              }} 
            />
          </IconButton>
        </Box>
      )}
      
      {/* Titre Navigation AMÉLIORÉ */}
      <Box sx={{ 
        px: 2, 
        py: 2, 
        backgroundColor: 'rgba(74, 144, 226, 0.05)',
        borderBottom: `2px solid ${theme.palette.primary.main}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 1
      }}>
        <Box sx={{
          width: 4,
          height: 24,
          backgroundColor: theme.palette.primary.main,
          borderRadius: 2
        }} />
        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 700, 
            color: theme.palette.primary.main,
            fontSize: '1.3rem',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            textShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}
        >
          Navigation
        </Typography>
      </Box>
      
      <List sx={{ pt: 2 }}>
        <ListItem 
          button 
          onClick={() => handleNavigation('/home')}
          sx={{
            mx: 1,
            borderRadius: 2,
            mb: 0.5,
            '&:hover': {
              backgroundColor: 'rgba(74, 144, 226, 0.08)',
              transform: 'translateX(4px)',
            },
            transition: 'all 0.3s ease',
            borderLeft: '4px solid transparent',
            '&:hover': {
              borderLeft: `4px solid ${theme.palette.primary.main}`,
              backgroundColor: 'rgba(74, 144, 226, 0.08)',
              transform: 'translateX(4px)',
            }
          }}
        >
          <ListItemIcon>
            <HomeIcon color="primary" sx={{ fontSize: '1.4rem' }} />
          </ListItemIcon>
          <ListItemText 
            primary="Home" 
            primaryTypographyProps={{ 
              fontWeight: 500,
              fontSize: '0.95rem'
            }}
          />
        </ListItem>
        
        {userRole === 'admin' && (
          <ListItem 
            button 
            onClick={() => handleNavigation('/dashboard')}
            sx={{
              mx: 1,
              borderRadius: 2,
              mb: 0.5,
              transition: 'all 0.3s ease',
              borderLeft: '4px solid transparent',
              '&:hover': {
                borderLeft: `4px solid ${theme.palette.primary.main}`,
                backgroundColor: 'rgba(74, 144, 226, 0.08)',
                transform: 'translateX(4px)',
              }
            }}
          >
            <ListItemIcon>
              <DashboardIcon color="primary" sx={{ fontSize: '1.4rem' }} />
            </ListItemIcon>
            <ListItemText 
              primary="Package Management" 
              primaryTypographyProps={{ 
                fontWeight: 500,
                fontSize: '0.95rem'
              }}
            />
          </ListItem>
        )}
        
        {userRole === 'admin' && (
          <ListItem 
            button 
            onClick={() => handleNavigation('/dashboardbi')}
            sx={{
              mx: 1,
              borderRadius: 2,
              mb: 0.5,
              transition: 'all 0.3s ease',
              borderLeft: '4px solid transparent',
              '&:hover': {
                borderLeft: `4px solid ${theme.palette.primary.main}`,
                backgroundColor: 'rgba(74, 144, 226, 0.08)',
                transform: 'translateX(4px)',
              }
            }}
          >
            <ListItemIcon>
              <DashboardIcon color="primary" sx={{ fontSize: '1.4rem' }} />
            </ListItemIcon>
            <ListItemText 
              primary="Dashboard" 
              primaryTypographyProps={{ 
                fontWeight: 500,
                fontSize: '0.95rem'
              }}
            />
          </ListItem>
        )}
      </List>
      
      <Divider sx={{ mx: 2, my: 2 }} />
      
      {/* Section Management AMÉLIORÉE */}
      <Box sx={{ px: 2, py: 1 }}>
        <Typography 
          variant="subtitle2" 
          sx={{ 
            color: 'text.secondary',
            fontWeight: 600,
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            opacity: 0.8
          }}
        >
          MANAGEMENT
        </Typography>
      </Box>
      
      <List sx={{ pt: 1 }}>
        {userRole === 'admin' && (
          <ListItem 
            button 
            onClick={() => handleNavigation('/users')}
            sx={{
              mx: 1,
              borderRadius: 2,
              mb: 0.5,
              transition: 'all 0.3s ease',
              borderLeft: '4px solid transparent',
              '&:hover': {
                borderLeft: `4px solid ${theme.palette.primary.main}`,
                backgroundColor: 'rgba(74, 144, 226, 0.08)',
                transform: 'translateX(4px)',
              }
            }}
          >
            <ListItemIcon>
              <PersonIcon color="primary" sx={{ fontSize: '1.4rem' }} />
            </ListItemIcon>
            <ListItemText 
              primary="Users" 
              primaryTypographyProps={{ 
                fontWeight: 500,
                fontSize: '0.95rem'
              }}
            />
          </ListItem>
        )}
        
        <ListItem 
          button 
          onClick={() => handleNavigation('/packages')}
          sx={{
            mx: 1,
            borderRadius: 2,
            mb: 0.5,
            transition: 'all 0.3s ease',
            borderLeft: '4px solid transparent',
            '&:hover': {
              borderLeft: `4px solid ${theme.palette.primary.main}`,
              backgroundColor: 'rgba(74, 144, 226, 0.08)',
              transform: 'translateX(4px)',
            }
          }}
        >
          <ListItemIcon>
            <InventoryIcon color="primary" sx={{ fontSize: '1.4rem' }} />
          </ListItemIcon>
          <ListItemText 
            primary="Packages" 
            primaryTypographyProps={{ 
              fontWeight: 500,
              fontSize: '0.95rem'
            }}
          />
        </ListItem>
        
        {userRole === 'admin' && (
          <ListItem 
            button 
            onClick={() => handleNavigation('/drivers')}
            sx={{
              mx: 1,
              borderRadius: 2,
              mb: 0.5,
              transition: 'all 0.3s ease',
              borderLeft: '4px solid transparent',
              '&:hover': {
                borderLeft: `4px solid ${theme.palette.primary.main}`,
                backgroundColor: 'rgba(74, 144, 226, 0.08)',
                transform: 'translateX(4px)',
              }
            }}
          >
            <ListItemIcon>
              <LocalShippingIcon color="primary" sx={{ fontSize: '1.4rem' }} />
            </ListItemIcon>
            <ListItemText 
              primary="Drivers" 
              primaryTypographyProps={{ 
                fontWeight: 500,
                fontSize: '0.95rem'
              }}
            />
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
        width: open ? drawerWidth : 0,
        flexShrink: 0,
        display: { xs: 'none', md: 'block' },
        transition: 'width 0.3s ease',
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          top: '64px',
          height: 'calc(100% - 64px)',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '0 0 20px rgba(0,0,0,0.1)',
        },
      }}
    >
      {sidebarContent}
    </Drawer>
  );
};

export default Sidebar;