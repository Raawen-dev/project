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

// Using reliable CDN images
const HERO_IMAGE = "https://cdn.pixabay.com/photo/2020/02/10/18/31/motor-scooter-4837310_1280.jpg";
const ABOUT_IMAGE = "https://cdn.prod.website-files.com/64ca37391046bd0e764dc522/64ca37391046bd0e764dce81_Furgoneta.2e16d0ba.fill-1920x600.png";
const STANDARD_DELIVERY_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGlaDXt3xMyK-hmMovTvY_u0X8M78qhOSQxw&s";
const EXPRESS_DELIVERY_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHLP4zGt8wy6EYO3zRcDIRtWEo_zlPyiosUQ&s";
const SPECIALIZED_HANDLING_IMAGE = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzSaeYeSYwbYNpA7x557ngXwlmuO9xoNd3UA&s";

function Welcome({ userRole }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Container 
      maxWidth={false} 
      disableGutters={isMobile}
      sx={{ 
        px: { xs: 1, sm: 2, md: 3 }
      }}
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
              Welcome to Box2Home
            </Typography>
            <Typography 
              variant={isMobile ? "body1" : "h6"} 
              sx={{ 
                maxWidth: { xs: '100%', md: '60%' }, 
                mb: 4 
              }}
            >
              Your trusted partner for reliable package delivery services. We bring your packages safely to your doorstep.
            </Typography>
            <Chip 
              icon={<LocalShippingIcon />} 
              label={`Logged in as ${userRole === 'admin' ? 'Administrator' : userRole === 'driver' ? 'Driver' : 'Customer'}`}
              color="secondary"
              sx={{ fontWeight: 'bold' }}
            />
          </Box>
        </Paper>

        {/* About Section */}
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3, md: 4 }, mb: 4, borderRadius: 2 }}>
          <Typography variant={isMobile ? "h5" : "h4"} component="h2" gutterBottom color="primary">
            About Box2Home
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="body1" paragraph>
                Founded in 2023, Box2Home has quickly established itself as a leading delivery service provider, focusing on reliability, speed, and customer satisfaction. Our mission is to revolutionize the delivery industry by providing seamless, transparent, and efficient services.
              </Typography>
              <Typography variant="body1" paragraph>
                We understand the importance of timely deliveries in today's fast-paced world. That's why we've built a robust network of professional drivers and cutting-edge technology to ensure your packages reach their destination safely and on time.
              </Typography>
              <Typography variant="body1">
                Whether you're a business looking for reliable logistics solutions or an individual sending a gift to a loved one, Box2Home is your trusted delivery partner every step of the way.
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
                alt="Delivery van on the road"
              />
            </Grid>
          </Grid>
        </Paper>

        {/* Services Section */}
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 3, md: 4 }, mb: 4, borderRadius: 2 }}>
          <Typography variant={isMobile ? "h5" : "h4"} component="h2" gutterBottom color="primary">
            Our Services
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={4}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image={STANDARD_DELIVERY_IMAGE}
                  alt="Package delivery"
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="h6" component="div" gutterBottom>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocalShippingIcon color="primary" sx={{ mr: 1 }} />
                      Standard Delivery
                    </Box>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Our standard delivery service ensures your packages reach their destination within 2-3 business days, with real-time tracking and delivery confirmation.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image={EXPRESS_DELIVERY_IMAGE}
                  alt="Express delivery"
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="h6" component="div" gutterBottom>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <SpeedIcon color="primary" sx={{ mr: 1 }} />
                      Express Delivery
                    </Box>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Need it faster? Our express delivery service guarantees same-day or next-day delivery, perfect for urgent packages and time-sensitive documents.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardMedia
                  component="img"
                  height="140"
                  image={SPECIALIZED_HANDLING_IMAGE}
                  alt="Specialized handling"
                  sx={{ objectFit: 'cover' }}
                />
                <CardContent>
                  <Typography variant="h6" component="div" gutterBottom>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <InventoryIcon color="primary" sx={{ mr: 1 }} />
                      Specialized Handling
                    </Box>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    For fragile, valuable, or oversized items, our specialized handling service provides extra care and attention throughout the delivery process.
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
                  Your packages are always handled with care and delivered securely to their destination.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: { xs: 1, md: 2 } }}>
                <SpeedIcon sx={{ fontSize: { xs: 40, md: 60 }, color: 'primary.main', mb: 2 }} />
                <Typography variant={isMobile ? "subtitle1" : "h6"} gutterBottom>Fast Service</Typography>
                <Typography variant="body2" color="text.secondary">
                  We pride ourselves on quick pickups and timely deliveries to meet your schedule.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: { xs: 1, md: 2 } }}>
                <SupportAgentIcon sx={{ fontSize: { xs: 40, md: 60 }, color: 'primary.main', mb: 2 }} />
                <Typography variant={isMobile ? "subtitle1" : "h6"} gutterBottom>24/7 Support</Typography>
                <Typography variant="body2" color="text.secondary">
                  Our customer service team is available around the clock to assist with any questions.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} sm={6} md={3}>
              <Box sx={{ textAlign: 'center', p: { xs: 1, md: 2 } }}>
                <PriceCheckIcon sx={{ fontSize: { xs: 40, md: 60 }, color: 'primary.main', mb: 2 }} />
                <Typography variant={isMobile ? "subtitle1" : "h6"} gutterBottom>Competitive Rates</Typography>
                <Typography variant="body2" color="text.secondary">
                  Quality service at affordable prices with no hidden fees or surprises.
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