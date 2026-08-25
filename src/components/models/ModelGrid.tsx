import { Box } from '@mui/material';
import { ModelCard } from './ModelCard';
import type { ModelListItem } from '../../data/mockData';

type ModelGridProps = {
  models: ModelListItem[];
};

export function ModelGrid({ models }: ModelGridProps) {
  return (
    <Box
      className="models-grid"
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, minmax(0, 1fr))',
          sm: 'repeat(2, minmax(0, 1fr))',
          md: 'repeat(3, minmax(0, 1fr))',
          lg: 'repeat(4, minmax(0, 1fr))',
        },
        gap: 1.5,
        minWidth: 0,
      }}
    >
      {models.map((model) => (
        <ModelCard key={model.id} model={model} />
      ))}
    </Box>
  );
}

export default ModelGrid;
