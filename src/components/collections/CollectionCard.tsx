import { CollectionsBookmark, Favorite } from '@mui/icons-material';
import { Box, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import type { ModelCollection } from '../../data/mockData';

type CollectionCardProps = { collection: ModelCollection };

export function CollectionCard({ collection }: CollectionCardProps) {
  const navigate = useNavigate();
  const [imageFailed, setImageFailed] = useState(false);
  return <Paper component="button" onClick={() => navigate(collection.name === 'My Favorites' ? '/favorites' : '/models')} elevation={0} sx={{ overflow: 'hidden', width: '100%', p: 0, textAlign: 'left', border: 0, borderRadius: 2, bgcolor: 'rgba(246,253,251,.94)', cursor: 'pointer', boxShadow: '0 8px 18px rgba(0,89,98,.08)', transition: 'transform .2s ease, box-shadow .2s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 14px 24px rgba(0,89,98,.16)' } }}><Box sx={{ height: 140, position: 'relative', overflow: 'hidden', color: 'white', bgcolor: '#157f86' }}>{!imageFailed ? <Box component="img" src={collection.image} alt="" onError={() => setImageFailed(true)} sx={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', filter: 'brightness(.7)' }} /> : <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', bgcolor: '#237f86' }}><CollectionsBookmark sx={{ fontSize: 48, opacity: .8 }} /></Box>}<Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', p: 2, background: 'linear-gradient(transparent, rgba(5,59,68,.72))' }}><Box sx={{ width: 38, height: 38, display: 'grid', placeItems: 'center', borderRadius: 1, bgcolor: 'rgba(255,255,255,.2)' }}>{collection.name === 'My Favorites' ? <Favorite /> : <CollectionsBookmark />}</Box></Box></Box><Box sx={{ p: 2 }}><Typography sx={{ color: '#173b4a', fontWeight: 700 }}>{collection.name}</Typography><Typography sx={{ mt: .5, color: '#789398', fontSize: 12 }}>{collection.modelCount} models</Typography><Typography sx={{ mt: 1.2, color: '#638087', fontSize: 13, lineHeight: 1.5 }}>{collection.description}</Typography></Box></Paper>;
}
