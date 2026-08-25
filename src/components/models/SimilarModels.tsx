import { ChevronRight } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';
import { similarModels } from '../../data/mockData';
import { ModelCard } from './ModelCard';

export function SimilarModels() {
  return <Box sx={{ mt: 3, minWidth: 0 }}><Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.2, color: 'white' }}><Typography variant="h6" sx={{ fontWeight: 700 }}>Similar Models</Typography><Button endIcon={<ChevronRight />} sx={{ color: 'white', textTransform: 'none' }}>View All</Button></Box><Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(5, 155px)', sm: 'repeat(5, minmax(0, 1fr))' }, gap: 1.2, overflowX: { xs: 'auto', sm: 'visible' }, pb: { xs: 1, sm: 0 } }}>{similarModels.map((model) => <ModelCard key={model.name} model={model} />)}</Box></Box>;
}
