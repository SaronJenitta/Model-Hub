import { Apps, ChevronRight } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import { ModelFilters } from '../components/models/ModelFilters';
import { ModelGrid } from '../components/models/ModelGrid';
import { modelCategories, models } from '../data/mockData';

export function Models() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('recent');
  const [visibleCount, setVisibleCount] = useState(6);
  const filteredModels = useMemo(() => {
    const query = search.trim().toLowerCase();
    return models.filter((model) => (!query || `${model.name} ${model.category}`.toLowerCase().includes(query)) && (category === 'All' || model.category === category)).sort((first, second) => {
      if (sort === 'views') return second.views - first.views;
      if (sort === 'downloads') return second.downloads - first.downloads;
      if (sort === 'rating') return Number(second.rating) - Number(first.rating);
      if (sort === 'name') return first.name.localeCompare(second.name);
      return second.createdAt - first.createdAt;
    });
  }, [category, search, sort]);

  const visibleModels = filteredModels.slice(0, visibleCount);

  return <Box className="page models-page" sx={{ minWidth: 0 }}><Box className="models-breadcrumb" sx={{ display: 'flex', alignItems: 'center', gap: .5, mb: 1.5, color: '#729096', fontSize: 14 }}><span>Home</span><ChevronRight fontSize="small" /><strong style={{ color: '#197e83' }}>3D Models</strong></Box><Box className="models-heading" sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', mb: 2.5 }}><Box><Typography variant="h4" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'white', fontWeight: 700, fontSize: { xs: 26, md: 32 } }}><Apps /> 3D Models</Typography><Typography sx={{ mt: .6, color: 'rgba(255,255,255,.78)', fontSize: 14 }}>Browse and explore the ModelHub library.</Typography></Box><Typography className="model-count" sx={{ color: 'white', fontWeight: 600, fontSize: 14 }}>{filteredModels.length} models</Typography></Box><ModelFilters search={search} category={category} sort={sort} categories={modelCategories} onSearchChange={setSearch} onCategoryChange={setCategory} onSortChange={setSort} /><ModelGrid models={visibleModels} />{filteredModels.length === 0 && <Box className="empty-models" sx={{ py: 7, textAlign: 'center', color: 'rgba(255,255,255,.85)' }}><Typography variant="h6">No models found</Typography><Typography>Try a different search or category.</Typography></Box>}{visibleModels.length < filteredModels.length && <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}><Button onClick={() => setVisibleCount((count) => count + 6)} sx={{ color: 'white', border: '1px solid rgba(255,255,255,.55)', textTransform: 'none', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,.1)' } }}>Load More</Button></Box>}</Box>;
}

export default Models;
