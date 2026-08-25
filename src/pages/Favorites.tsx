import { FavoriteBorder, ChevronRight, Search } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ModelCard } from '../components/models/ModelCard';
import { favoriteModels } from '../data/mockData';

export default function Favorites() {
  const navigate = useNavigate();
  return <Box className="page" sx={{ minWidth: 0 }}><Box sx={{ display: 'flex', alignItems: 'center', gap: .5, mb: 2, color: '#729096', fontSize: 14 }}><span>Home</span><ChevronRight fontSize="small" /><strong style={{ color: '#197e83' }}>Favorites</strong></Box><Typography variant="h4" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'white', fontWeight: 700, fontSize: { xs: 26, md: 32 } }}><FavoriteBorder /> Favorites</Typography><Typography sx={{ mt: .6, mb: 3, color: 'rgba(255,255,255,.78)', fontSize: 14 }}>Your saved 3D models.</Typography>{favoriteModels.length ? <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }, gap: 1.5 }}>{favoriteModels.map((model) => <ModelCard key={model.id} model={model} />)}</Box> : <Box sx={{ py: 8, textAlign: 'center', color: 'white' }}><FavoriteBorder sx={{ fontSize: 46, color: '#a7eee5' }} /><Typography variant="h6" sx={{ mt: 1 }}>No favorites yet</Typography><Typography sx={{ mt: .5, color: 'rgba(255,255,255,.75)' }}>Save models you love and they will appear here.</Typography><Button onClick={() => navigate('/models')} startIcon={<Search />} sx={{ mt: 2, color: 'white', bgcolor: '#1cc0b9', textTransform: 'none', '&:hover': { bgcolor: '#13aaa5' } }}>Browse models</Button></Box>}</Box>;
}
