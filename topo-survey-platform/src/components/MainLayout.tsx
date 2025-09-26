import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Button,
  Badge,
  IconButton,
  useTheme,
  Fab,
  Avatar
} from '@mui/material';
import logo from '../assets/logo.svg';
import { Dashboard, Person, Upload, Notifications, Assessment, ChatBubbleOutline, MoreVert } from '@mui/icons-material';

interface MainLayoutProps {
  children: React.ReactNode;
  title: string;
}

const drawerWidth = 240;

const menuItems = [
  { name: 'Tableau de Bord', path: '/dashboard', icon: <Dashboard /> },
  { name: 'Informations Personnelles', path: '/profile', icon: <Person /> },
  { name: 'Uploader un Levé', path: '/upload', icon: <Upload /> },
  { name: 'Notifications', path: '/notifications', icon: <Notifications />, notificationCount: 6 },
  { name: 'Tous les Résultats', path: '/results', icon: <Assessment /> },
];

const MainLayout: React.FC<MainLayoutProps> = ({ children, title }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleLogout = () => navigate('/login');

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Toolbar sx={{ backgroundColor: theme.palette.primary.main, color: 'white', p: 2 }} />

      <List sx={{ flexGrow: 1, p: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.name} disablePadding sx={{ mb: 1 }}>
            <ListItemButton
              component={NavLink}
              to={item.path}
              sx={{
                borderRadius: '12px',
                '&.active': {
                  backgroundColor: theme.palette.secondary.main,
                  color: theme.palette.primary.main,
                  fontWeight: 'bold',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  '& .MuiListItemIcon-root': { color: theme.palette.primary.main },
                },
                '&:hover': { backgroundColor: theme.palette.background.default },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.name} primaryTypographyProps={{ fontWeight: 'medium' }} />
              {item.notificationCount && (
                <Badge
                  badgeContent={item.notificationCount}
                  color="error"
                  sx={{ '& .MuiBadge-badge': { backgroundColor: theme.palette.error.main } }}
                />
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            p: 1,
            borderRadius: 2,
            '&:hover': { backgroundColor: theme.palette.background.default, cursor: 'pointer' },
          }}
        >
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            variant="dot"
            sx={{ '& .MuiBadge-dot': { backgroundColor: theme.palette.success.main, border: '2px solid white' } }}
          >
            <Avatar alt="User Name" src="https://via.placeholder.com/40" />
          </Badge>
          <Box sx={{ ml: 2, flexGrow: 1 }}>
            <Typography sx={{ fontWeight: 'bold' }}>User Name</Typography>
            <Typography variant="caption" color="text.secondary">Premium</Typography>
          </Box>
          <IconButton><MoreVert /></IconButton>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', backgroundColor: theme.palette.background.default, minHeight: '100vh' }}>
      <AppBar position="fixed" sx={{ width: '100%', ml: 0, backgroundColor: 'white', color: 'black', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <img src={logo} alt="AYIKÙGBAN Logo" width="32" height="32" style={{ marginRight: theme.spacing(1) }} />
            <Typography variant="h6" noWrap sx={{ fontWeight: 'bold' }}>AYIKÙGBAN</Typography>
          </Box>
          <ListItemButton component={NavLink} to="/chatbot" sx={{ color: 'black', '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' }, borderRadius: 1 }}>
            <IconButton color="inherit" aria-label="Topo AI" title="Topo AI" sx={{ mr: 1 }}><ChatBubbleOutline /></IconButton>
            <Typography variant="h6" color="inherit" noWrap>Topo AI</Typography>
          </ListItemButton>
          <Button
            variant="contained"
            onClick={handleLogout}
            sx={{
              background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
              color: 'white',
              '&:hover': { transform: 'scale(1.05)' },
            }}
          >
            Déconnexion
          </Button>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="mailbox folders">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRadius: '0 20px 20px 0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' } }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 'none', borderRadius: '0 20px 20px 0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' } }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, pt: `calc(64px + ${theme.spacing(3)})`, pl: 3, pr: 3 }}>
        {children}
      </Box>

      <Fab
        color="primary"
        aria-label="chatbot"
        sx={{ position: 'fixed', bottom: 16, right: 16, background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`, '&:hover': { transform: 'scale(1.05)' } }}
        onClick={() => navigate('/chatbot')}
      >
        <ChatBubbleOutline />
      </Fab>
    </Box>
  );
};

export default MainLayout;
