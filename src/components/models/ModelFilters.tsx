import { Search } from '@mui/icons-material';
import { Box, MenuItem, Select, TextField } from '@mui/material';

type ModelFiltersProps = {
  search: string;
  category: string;
  sort: string;
  categories: string[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: string) => void;
};

export function ModelFilters({ search, category, sort, categories, onSearchChange, onCategoryChange, onSortChange }: ModelFiltersProps) {
  return <Box className="models-filter-row" sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: 2.5, flexWrap: 'wrap', '& .MuiOutlinedInput-root': { bgcolor: 'rgba(246,253,251,.94)', borderRadius: 1.5, '& fieldset': { borderColor: 'rgba(42,137,143,.18)' } } }}>
    <Box sx={{ position: 'relative', flex: '1 1 360px' }}><Search sx={{ position: 'absolute', zIndex: 1, top: '50%', left: 14, transform: 'translateY(-50%)', color: '#8ba2a5', fontSize: 20 }} /><TextField value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search models..." size="small" className="models-search" sx={{ width: '100%', '& input': { pl: 5 } }} /></Box>
    <Select value={category} onChange={(event) => onCategoryChange(event.target.value)} size="small" className="models-select" aria-label="Filter by category" sx={{ minWidth: 150 }}>{categories.map((item) => <MenuItem value={item} key={item}>{item}</MenuItem>)}</Select>
    <Select value={sort} onChange={(event) => onSortChange(event.target.value)} size="small" className="models-select models-sort" aria-label="Sort models" sx={{ minWidth: 170 }}><MenuItem value="recent">Most Recent</MenuItem><MenuItem value="views">Most Viewed</MenuItem><MenuItem value="downloads">Most Downloaded</MenuItem><MenuItem value="rating">Highest Rated</MenuItem><MenuItem value="name">Name A-Z</MenuItem></Select>
  </Box>;
}
