import { ChevronRight } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';
import { CollectionCard } from '../components/collections/CollectionCard';
import { collections } from '../data/mockData';

export default function Collections() {
  return <Box className="page" sx={{ minWidth: 0 }}><Box sx={{ display: 'flex', alignItems: 'center', gap: .5, mb: 2, color: '#729096', fontSize: 14 }}><span>Home</span><ChevronRight fontSize="small" /><strong style={{ color: '#197e83' }}>Collections</strong></Box><Typography variant="h4" sx={{ color: 'white', fontWeight: 700, fontSize: { xs: 26, md: 32 } }}>Collections</Typography><Typography sx={{ mt: .6, mb: 3, color: 'rgba(255,255,255,.78)', fontSize: 14 }}>Curated model groups for your next project.</Typography><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }, gap: 1.5 }}>{collections.map((collection) => <CollectionCard key={collection.name} collection={collection} />)}</Box></Box>;
}
