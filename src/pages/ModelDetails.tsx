import { ChevronRight } from '@mui/icons-material';
import { Box, Paper } from '@mui/material';
import { modelDetails } from '../data/mockData';
import { DescriptionCard } from '../components/models/DescriptionCard';
import { ModelInfo } from '../components/models/ModelInfo';
import { ModelViewer } from '../components/models/ModelViewer';
import { SimilarModels } from '../components/models/SimilarModels';

export function ModelDetails() {
  return <Box sx={{ maxWidth: 1500, mx: 'auto', p: { xs: 1.5, sm: 2.5, md: 4 }, minWidth: 0 }}><Box sx={{ display: 'flex', alignItems: 'center', gap: .5, mb: 1.5, color: '#729096', fontSize: 14, overflow: 'hidden', whiteSpace: 'nowrap' }}><span>Models</span><ChevronRight fontSize="small" /><span>Chairs</span><ChevronRight fontSize="small" /><strong style={{ color: '#197e83', overflow: 'hidden', textOverflow: 'ellipsis' }}>{modelDetails.name}</strong></Box><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 365px' }, gap: 2, minWidth: 0 }}><Box sx={{ minWidth: 0 }}><Paper elevation={0} sx={{ p: 1.25, borderRadius: 2, bgcolor: 'rgba(246,253,251,.93)', boxShadow: '0 10px 24px rgba(0,89,98,.08)' }}><ModelViewer modelUrl={modelDetails.modelUrl} imageUrl={modelDetails.image} /></Paper><DescriptionCard description={modelDetails.description} /></Box><ModelInfo /></Box><SimilarModels /></Box>;
}

export default ModelDetails;
