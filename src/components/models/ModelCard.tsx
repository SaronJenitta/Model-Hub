import { Download, Favorite, FavoriteBorder, Star, VisibilityOutlined } from '@mui/icons-material';
import { Box, IconButton, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import type { SimilarModel } from '../../data/mockData';

type ModelCardProps = {
  model: SimilarModel;
};

export function ModelCard({ model }: ModelCardProps) {
  const [favorite, setFavorite] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const navigate = useNavigate();

  return (
    <Paper component="article" elevation={0} onClick={() => navigate(`/models/${model.id ?? model.name.toLowerCase().replaceAll(' ', '-')}`)} sx={{ position: 'relative', minWidth: { xs: 155, sm: 0 }, p: 1, borderRadius: 2, bgcolor: 'rgba(246,253,251,.94)', boxShadow: '0 8px 18px rgba(0,89,98,.08)', cursor: 'pointer', transition: 'transform .2s ease, box-shadow .2s ease', '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 12px 24px rgba(0,89,98,.16)' } }}>
      <Box sx={{ height: { xs: 112, sm: 128 }, overflow: 'hidden', position: 'relative', borderRadius: 1, bgcolor: '#d9ecea' }}>
        {model.image && !imageFailed ? <Box component="img" src={model.image} alt={model.name} onError={() => setImageFailed(true)} sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : <Box className={`chair chair-${model.color}`} sx={{ transform: 'translateX(-50%) scale(.42)', transformOrigin: 'top center', bottom: -20 }}><Box className="chair-back" /><Box className="chair-seat" /><Box className="chair-arm arm-left" /><Box className="chair-arm arm-right" /><Box className="chair-leg leg-left" /><Box className="chair-leg leg-right" /><Box className="chair-leg leg-back-left" /><Box className="chair-leg leg-back-right" /></Box>}
        <IconButton aria-label={favorite ? `Remove ${model.name} from favorites` : `Add ${model.name} to favorites`} onClick={(event) => { event.stopPropagation(); setFavorite((value) => !value); }} sx={{ position: 'absolute', top: 4, right: 4, p: .5, color: favorite ? '#e36b78' : '#4f8588', bgcolor: 'rgba(255,255,255,.84)', '&:hover': { bgcolor: 'white' } }}>{favorite ? <Favorite fontSize="small" /> : <FavoriteBorder fontSize="small" />}</IconButton>
      </Box>
      <Typography sx={{ mt: 1, px: .5, color: '#173b4a', fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{model.name}</Typography>
      <Typography sx={{ px: .5, color: '#789398', fontSize: 11 }}>{model.category}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: .25, mt: .5, px: .5, color: '#168f92', fontSize: 12 }}><span style={{ color: '#173b4a', marginRight: 3 }}>{model.rating}</span>{[1, 2, 3, 4, 5].map((star) => <Star key={star} sx={{ fontSize: 14 }} />)}</Box><Box sx={{ display: 'flex', gap: 1.4, mt: .7, px: .5, color: '#789398', fontSize: 11 }}><span><VisibilityOutlined sx={{ fontSize: 14, verticalAlign: 'middle', mr: .3 }} />{(model.views ?? 0).toLocaleString()}</span><span><Download sx={{ fontSize: 14, verticalAlign: 'middle', mr: .3 }} />{(model.downloads ?? 0).toLocaleString()}</span></Box>
    </Paper>
  );
}
