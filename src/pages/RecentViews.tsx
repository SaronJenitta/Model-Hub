import { ChevronRight, History, Search } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ModelCard } from '../components/models/ModelCard';
import { recentModels } from '../data/mockData';

export default function RecentViews() {
  const navigate = useNavigate();
  return <Box className="page" sx={{ minWidth: 0 }}><Box sx={{ display: 'flex', alignItems: 'center', gap: .5, mb: 2, color: '#729096', fontSize: 14 }}><span>Home</span><ChevronRight fontSize="small" /><strong style={{ color: '#197e83' }}>Recent Views</strong></Box><Typography variant="h4" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'white', fontWeight: 700, fontSize: { xs: 26, md: 32 } }}><History /> Recent Views</Typography><Typography sx={{ mt: .6, mb: 3, color: 'rgba(255,255,255,.78)', fontSize: 14 }}>Models you viewed recently.</Typography>{recentModels.length ? <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }, gap: 1.5 }}>{recentModels.map((item) => <Box key={item.model.id} sx={{ minWidth: 0 }}><ModelCard model={item.model} /><Typography sx={{ mt: .7, px: 1, color: 'rgba(255,255,255,.72)', fontSize: 11 }}>Viewed {item.viewedAt}</Typography></Box>)}</Box> : <Box sx={{ py: 8, textAlign: 'center', color: 'white' }}><History sx={{ fontSize: 46, color: '#a7eee5' }} /><Typography variant="h6" sx={{ mt: 1 }}>No recent views</Typography><Typography sx={{ mt: .5, color: 'rgba(255,255,255,.75)' }}>Models you view will be listed here.</Typography><Button onClick={() => navigate('/models')} startIcon={<Search />} sx={{ mt: 2, color: 'white', bgcolor: '#1cc0b9', textTransform: 'none', '&:hover': { bgcolor: '#13aaa5' } }}>Browse models</Button></Box>}</Box>;
}
