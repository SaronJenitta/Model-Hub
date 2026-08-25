import { Apps, Architecture, Chair, DirectionsCar, Devices, HomeWork } from '@mui/icons-material';
import { Box, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import type { ModelCategory } from '../../data/mockData';

type CategoryCardProps = { category: ModelCategory };
const icons = { Furniture: Chair, Interior: HomeWork, Architecture, Vehicles: DirectionsCar, Electronics: Devices };

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = icons[category.name as keyof typeof icons] ?? Apps;
  const navigate = useNavigate();
  const [imageFailed, setImageFailed] = useState(false);
  return <Paper component="button" onClick={() => navigate('/models')} elevation={0} sx={{ display: 'block', width: '100%', p: 1, textAlign: 'left', border: 0, borderRadius: 2, bgcolor: 'rgba(246,253,251,.94)', color: '#173b4a', cursor: 'pointer', boxShadow: '0 8px 18px rgba(0,89,98,.08)', transition: 'transform .2s ease, box-shadow .2s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 14px 24px rgba(0,89,98,.16)' } }}><Box sx={{ height: 132, position: 'relative', overflow: 'hidden', borderRadius: 1.5, bgcolor: '#d9ecea' }}>{!imageFailed ? <Box component="img" src={category.image} alt="" onError={() => setImageFailed(true)} sx={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }} /> : <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', color: '#149b9d' }}><Icon sx={{ fontSize: 52 }} /></Box>}<Box sx={{ position: 'absolute', right: 8, bottom: 8, width: 34, height: 34, display: 'grid', placeItems: 'center', borderRadius: 1, bgcolor: 'rgba(255,255,255,.88)', color: '#149b9d' }}><Icon sx={{ fontSize: 20 }} /></Box></Box><Box sx={{ p: 1.25 }}><Typography sx={{ fontWeight: 700, fontSize: 16 }}>{category.name}</Typography><Typography sx={{ mt: .5, color: '#789398', fontSize: 13 }}>{category.modelCount} models</Typography></Box></Paper>;
}
