import { useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Apps, BarChart, Category, ChevronRight, CloudUpload, CollectionsBookmark, Download, FavoriteBorder, Fullscreen, GridView, Groups, History, KeyboardArrowDown, Menu, MoreVert, PanToolAlt, Person, PhotoCameraOutlined, Public, RestartAlt, Search, SettingsOutlined, Share, Star, StarBorder, TouchApp, VisibilityOutlined, ZoomIn } from '@mui/icons-material';
import { Avatar, Box, Button, Drawer, IconButton, Paper, Stack, TextField, Typography } from '@mui/material';


import './App.css';
import Categories from './pages/Categories';
import Collections from './pages/Collections';
import Favorites from './pages/Favorites';
import Models from './pages/Models';
import RecentViews from './pages/RecentViews';
import ModelDetailsPage from './pages/ModelDetails';
import UploadModel from './pages/UploadModel';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

type NavItem = { label: string; icon: typeof Apps; path: string };
const mainNavigation: NavItem[] = [
	{ label: 'Dashboard', icon: GridView, path: '/' }, { label: 'Models', icon: Apps, path: '/models' },
	{ label: 'Categories', icon: Category, path: '/categories' }, { label: 'Collections', icon: CollectionsBookmark, path: '/collections' },
	{ label: 'Recent Views', icon: History, path: '/recent' }, { label: 'Favorites', icon: FavoriteBorder, path: '/favorites' },
];
const accountNavigation: NavItem[] = [{ label: 'Profile', icon: Person, path: '/profile' }, { label: 'Settings', icon: SettingsOutlined, path: '/settings' }];
const adminNavigation: NavItem[] = [{ label: 'Users', icon: Groups, path: '/users' }, { label: 'All Models', icon: Apps, path: '/all-models' }, { label: 'Reports', icon: BarChart, path: '/reports' }];
const similarModels = [{ name: 'Lounge Chair', color: 'blue', rating: '4.7' }, { name: 'Wooden Chair', color: 'wood', rating: '4.7' }, { name: 'Minimal Chair', color: 'white', rating: '4.7' }, { name: 'Comfort Chair', color: 'yellow', rating: '4.5' }, { name: 'Office Chair', color: 'black', rating: '4.5' }];

function NavigationGroup({ title, items, onNavigate }: { title: string; items: NavItem[]; onNavigate?: () => void }) {
	return <Box className="nav-group"><Typography className="nav-label">{title}</Typography>{items.map(({ label, icon: Icon, path }) => <NavLink key={label} to={path} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`} onClick={onNavigate}><Icon fontSize="small" /><span>{label}</span></NavLink>)}</Box>;
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
	return <Box className="sidebar-content"><Box className="brand"><Box className="brand-mark"><Box component="span" /></Box><Box><Typography className="brand-name">ModelHub</Typography><Typography className="brand-subtitle">3D Model Viewer</Typography></Box></Box><Box className="nav-scroll"><NavigationGroup title="MAIN" items={mainNavigation} onNavigate={onNavigate} /><NavigationGroup title="ACCOUNT" items={accountNavigation} onNavigate={onNavigate} /><NavigationGroup title="ADMIN" items={adminNavigation} onNavigate={onNavigate} /></Box><Box className="sidebar-bottom"><Button component={NavLink} to="/upload" fullWidth className="upload-button" startIcon={<CloudUpload />} onClick={onNavigate}>Upload Model</Button><Box className="profile-mini"><Avatar className="profile-avatar" src="/images/avatars/user-avatar.jpg" alt="Arun Kumar" /><Box sx={{ minWidth: 0 }}><Typography className="profile-name">Arun Kumar</Typography><Typography className="profile-email">arun@example.com</Typography></Box><KeyboardArrowDown fontSize="small" /></Box></Box></Box>;
}

function Header({ onMenu }: { onMenu: () => void }) {
	return <Box component="header" className="header"><IconButton className="mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu /></IconButton><Box className="mobile-brand"><Typography className="brand-name">ModelHub</Typography></Box><Box className="search-wrap"><Search className="search-icon" fontSize="small" /><TextField className="search" placeholder="Search 3D models..." variant="outlined" size="small" /></Box><Box className="header-user"><Avatar className="header-avatar" src="/images/avatars/user-avatar.jpg" alt="Arun Kumar" /><Box><Typography className="header-user-name">Arun Kumar</Typography><Typography className="header-user-role">Administrator</Typography></Box><KeyboardArrowDown fontSize="small" /></Box></Box>;
}

function Chair({ color = 'main' }: { color?: string }) {
	return <Box className={`chair chair-${color}`}><Box className="chair-back" /><Box className="chair-seat" /><Box className="chair-arm arm-left" /><Box className="chair-arm arm-right" /><Box className="chair-leg leg-left" /><Box className="chair-leg leg-right" /><Box className="chair-leg leg-back-left" /><Box className="chair-leg leg-back-right" /></Box>;
}

function Stat({ label, value, icon: Icon }: { label: string; value: string; icon: typeof Apps }) {
	return <Paper className="stat"><Box><Typography className="stat-label">{label}</Typography><Typography className="stat-value">{value}</Typography></Box><Icon className="stat-icon" /></Paper>;
}

function ViewerToolbar() {
	return <Box className="viewer-tools"><IconButton><RestartAlt /></IconButton><Typography>Rotate</Typography><IconButton><PanToolAlt /></IconButton><Typography>Pan</Typography><IconButton><ZoomIn /></IconButton><Typography>Zoom</Typography><IconButton><Fullscreen /></IconButton><Typography>Fit View</Typography><IconButton><RestartAlt /></IconButton><Typography>Reset</Typography></Box>;
}

function SimilarModels() {
	return <Box className="similar-section"><Box className="section-heading"><Typography variant="h6">Similar Models</Typography><Typography>Step 1</Typography><Typography>Step 2</Typography><Button endIcon={<ChevronRight />}>View All</Button></Box><Box className="model-grid">{similarModels.map((model) => <Paper className="model-card" key={model.name}><Box className="model-thumb"><Chair color={model.color} /></Box><Typography className="model-name">{model.name}</Typography><Box className="rating"><span>{model.rating}</span><Star fontSize="inherit" /><Star fontSize="inherit" /><Star fontSize="inherit" /><Star fontSize="inherit" /><StarBorder fontSize="inherit" /></Box></Paper>)}</Box></Box>;
}

function Viewer() {
	return <Paper className="viewer-panel"><Box className="breadcrumbs"><span>Models</span><ChevronRight /><span>Chairs</span><ChevronRight /><strong>Modern Chair</strong></Box><Box className="viewer-stage"><ViewerToolbar /><Box className="stage-actions"><IconButton><Fullscreen /></IconButton><IconButton><PhotoCameraOutlined /></IconButton></Box><Box className="platform" /><Chair /><Box className="view-switcher"><Button startIcon={<Apps />}>3D View</Button><Button startIcon={<TouchApp />}>AR View</Button></Box></Box></Paper>;
}

function ModelDetails() {
	return <Stack className="details-column" spacing={2}><Paper className="details-card"><Box className="details-title"><Typography variant="h5">Modern Chair</Typography><Stack direction="row"><IconButton><StarBorder /></IconButton><IconButton><MoreVert /></IconButton></Stack></Box><Typography className="muted">Interior <b>•</b> Chair</Typography><Box className="big-rating"><strong>4.8</strong><Star /><Star /><Star /><Star /><Star /><span>(56 reviews)</span></Box><Box className="specs">{[['Format', 'GLB'], ['File Size', '6.2 MB'], ['Dimensions', '80 x 70 x 85 cm'], ['Polygons', '24,532'], ['Uploaded By', 'Admin'], ['Uploaded On', '12 May 2024']].map(([label, value]) => <Box className="spec-row" key={label}><span>{label}</span><strong>{value}</strong></Box>)}</Box><Button fullWidth className="ar-button" startIcon={<Public />}>View in AR</Button><Stack direction="row" spacing={1} className="detail-actions"><Button fullWidth startIcon={<Download />}>Download</Button><Button fullWidth startIcon={<Share />}>Share</Button></Stack></Paper><Paper className="description-card"><Typography variant="h6">Description</Typography><Typography>A comfortable modern chair with premium quality materials. Perfect for interior visualization and AR placement.</Typography><Button endIcon={<KeyboardArrowDown />}>Show more</Button></Paper></Stack>;
}

function Dashboard() {
	return <Box className="page"><Paper className="welcome"><Box><Typography variant="h5">Welcome back, Arun. <span className="wave">◒</span></Typography><Typography>Explore, view and interact with 3D models in real time.</Typography></Box><Box className="stats"><Stat label="Total Models" value="128" icon={Apps} /><Stat label="Total Views" value="3.2K" icon={VisibilityOutlined} /><Stat label="Total Downloads" value="842" icon={Download} /><Stat label="Likes" value="1.1K" icon={FavoriteBorder} /></Box></Paper><Box className="content-grid"><Box><Viewer /><SimilarModels /></Box><ModelDetails /></Box><Box className="checklist"><Typography><span />Integrate frontend with backend and test</Typography><Typography><span />Test entire application</Typography></Box></Box>;
}

function AppShell() {
	const [drawerOpen, setDrawerOpen] = useState(false);
	const location = useLocation();
	return <Box className="app-shell"><Box component="aside" className="desktop-sidebar"><Sidebar /></Box><Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} className="mobile-drawer"><Sidebar onNavigate={() => setDrawerOpen(false)} /></Drawer><Box className="main-shell"><Header onMenu={() => setDrawerOpen(true)} /><Routes><Route path="/" element={<Dashboard />} /><Route path="/models" element={<Models />} /><Route path="/models/:id" element={<ModelDetailsPage />} /><Route path="/categories" element={<Categories />} /><Route path="/collections" element={<Collections />} /><Route path="/favorites" element={<Favorites />} /><Route path="/recent" element={<RecentViews />} /><Route path="/upload" element={<UploadModel />} /><Route path="/profile" element={<Profile />} /><Route path="/settings" element={<Settings />} /><Route path="*" element={<Dashboard />} /></Routes></Box><Box className="route-marker" aria-hidden="true">{location.pathname}</Box></Box>;
}

function App() {
	return <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><AppShell /></BrowserRouter>;
}

export default App;
