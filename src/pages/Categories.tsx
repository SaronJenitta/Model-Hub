import { ChevronRight } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';
import { CategoryCard } from '../components/categories/CategoryCard';
import { modelCategoryCards } from '../data/mockData';

export default function Categories() {
  return <Box className="page" sx={{ minWidth: 0 }}><Box sx={{ display: 'flex', alignItems: 'center', gap: .5, mb: 2, color: '#729096', fontSize: 14 }}><span>Home</span><ChevronRight fontSize="small" /><strong style={{ color: '#197e83' }}>Categories</strong></Box><Typography variant="h4" sx={{ color: 'white', fontWeight: 700, fontSize: { xs: 26, md: 32 } }}>Categories</Typography><Typography sx={{ mt: .6, mb: 3, color: 'rgba(255,255,255,.78)', fontSize: 14 }}>Browse models by category.</Typography><Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))', lg: 'repeat(5, minmax(0, 1fr))' }, gap: 1.5 }}>{modelCategoryCards.map((category) => <CategoryCard key={category.name} category={category} />)}</Box></Box>;
}
