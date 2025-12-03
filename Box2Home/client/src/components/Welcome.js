import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Divider,
  Chip,
  useMediaQuery,
  useTheme
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import InventoryIcon from '@mui/icons-material/Inventory';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import PriceCheckIcon from '@mui/icons-material/PriceCheck';

const HERO_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQujj6Z9S6K5RFmjgn4olsDDFD4RYWG16gLlg&s";
const ABOUT_IMAGE = "https://www.smu.tn/storage/app/uploads/public/007/160/60f/thumb__450_450_0_0_auto.jpg";
const STANDARD_DELIVERY_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7uJR0MiXJXzHmFDT5lj0Vo2GJQ7kg4dqcNVLz2Q5fhQ2zJtV1qZWfkspHv28jTEcQ-78&usqp=CAU";
const EXPRESS_DELIVERY_IMAGE = "https://www.smu.tn/storage/app/media/logos/MEDTECH-LOGO.png";

function Welcome({ userRole }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Container 
      maxWidth={false} 
      disableGutters={isMobile}
      sx={{ px: { xs: 1, sm: 2, md: 3 } }}
    >
      <Box sx={{ mt: 4 }}>
        
        {/* Hero Section */}
        <Paper 
          elevation={3} 
          sx={{ 
            p: { xs: 2, sm: 3, md: 4 }, 
            mb: 4, 
            borderRadius: 2,
            background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <Box 
            sx={{ 
              position: 'absolute', 
              top: 0, 
              right: 0, 
              width: { xs: '100%', md: '40%' }, 
              height: '100%',
              opacity: { xs: 0.1, md: 0.2 },
              backgroundImage: `url("${HERO_IMAGE}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              zIndex: 0
            }}
          />
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography 
              variant={isMobile ? "h4" : "h3"} 
              component="h1" 
              gutterBottom 
              fontWeight="bold"
            >
              Welcome to SMU Community
            </Typography>

            {/* Removed the paragraph here */}

            <Chip 
              icon={<LocalShippingIcon />} 
              label={`Logged in as ${
                userRole === 'admin' 
                  ? 'Administrator' 
                  : userRole === 'driver' 
                    ? 'Driver' 
                    : 'Collaborator'
              }`}
              color="secondary"
              sx={{ fontWeight: 'bold' }}
            />
          </Box>
        </Paper>

        {/* About Section */}
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3, md: 4 }, mb: 4, borderRadius: 2 }}>
          <Typography variant={isMobile ? "h5" : "h4"} component="h2" gutterBottom color="primary">
            About SMU Community
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="body1" paragraph>
                SMU’s community is one that enables students to become global thinkers ready to embrace the multicultural world upon graduation. 
              </Typography>
              <Typography variant="body1" paragraph>
                To engage our students and push them to explore their differences outside of classrooms, our campus features many clubs, associations and social events aimed at personal and professional development.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: 2,
                  boxShadow: 3
                }}
                src={ABOUT_IMAGE}
                alt="SMU Community"
              />
            </Grid>
          </Grid>
        </Paper>

        {/* Schools Section */}
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3, md: 4 }, mb: 4, borderRadius: 2 }}>
          <Typography variant={isMobile ? "h5" : "h4"} component="h2" gutterBottom color="primary">
            Schools of SMU Community
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>

            {/* MSB */}
            <Grid item xs={12} sm={6} md={6}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image={STANDARD_DELIVERY_IMAGE}
                  alt="MSB"
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="h6" component="div" gutterBottom>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocalShippingIcon color="primary" sx={{ mr: 1 }} />
                      MSB
                    </Box>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    MSB offers a global education through its partner schools network in Europe and the USA.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* MEDTECH */}
            <Grid item xs={12} sm={6} md={6}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image={EXPRESS_DELIVERY_IMAGE}
                  alt="MEDTECH"
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="h6" component="div" gutterBottom>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <SpeedIcon color="primary" sx={{ mr: 1 }} />
                      MEDTECH
                    </Box>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    MedTech helps develop future engineers in Software, Computer Systems, AI, and more.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

          </Grid>
        </Paper>

        {/* Why Choose Us Section */}
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3, md: 4 }, borderRadius: 2 }}>
          <Typography variant={isMobile ? "h5" : "h4"} component="h2" gutterBottom color="primary">
            Why Choose Box2Home?
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            <Grid item xs={6} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: { xs: 1, md: 2 } }}>
                <SecurityIcon sx={{ fontSize: { xs: 40, md: 60 }, color: 'primary.main', mb: 2 }} />
                <Typography variant={isMobile ? "subtitle1" : "h6"} gutterBottom>Secure Delivery</Typography>
                <Typography variant="body2" color="text.secondary">
                  Your packages are handled with care.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: { xs: 1, md: 2 } }}>
                <SpeedIcon sx={{ fontSize: { xs: 40, md: 60 }, color: 'primary.main', mb: 2 }} />
                <Typography variant={isMobile ? "subtitle1" : "h6"} gutterBottom>Fast Service</Typography>
                <Typography variant="body2" color="text.secondary">
                  Quick pickups and timely deliveries.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: { xs: 1, md: 2 } }}>
                <SupportAgentIcon sx={{ fontSize: { xs: 40, md: 60 }, color: 'primary.main', mb: 2 }} />
                <Typography variant={isMobile ? "subtitle1" : "h6"} gutterBottom>24/7 Support</Typography>
                <Typography variant="body2" color="text.secondary">
                  We're here to assist anytime.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: { xs: 1, md: 2 } }}>
                <PriceCheckIcon sx={{ fontSize: { xs: 40, md: 60 }, color: 'primary.main', mb: 2 }} />
                <Typography variant={isMobile ? "subtitle1" : "h6"} gutterBottom>Affordable Rates</Typography>
                <Typography variant="body2" color="text.secondary">
                  No hidden fees.
                </Typography>
              </Box>
            </Grid>
          </Grid>
          
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button 
              variant="contained" 
              color="primary" 
              size={isMobile ? "medium" : "large"}
              onClick={() => window.location.href = '/packages'}
              startIcon={<InventoryIcon />}
            >
              Manage Your Packages
            </Button>
          </Box>
        </Paper>

      </Box>
    </Container>
  );
}

export default Welcome;
