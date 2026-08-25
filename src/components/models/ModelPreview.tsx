import { ImageOutlined, ViewInAr } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';
import { formatFileSize } from './ModelUploadDropzone';

type ModelPreviewProps = {
  modelFile: File | null;
  thumbnail: string;
  name: string;
  category: string;
};

export function ModelPreview({ modelFile, thumbnail, name, category }: ModelPreviewProps) {
  return <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(246,253,251,.72)', border: '1px solid rgba(255,255,255,.55)' }}><Typography sx={{ color: '#173b4a', fontWeight: 700, fontSize: 16, mb: 1.5 }}>Preview</Typography><Box sx={{ height: 190, position: 'relative', overflow: 'hidden', display: 'grid', placeItems: 'center', borderRadius: 1.5, bgcolor: '#d7efec' }}>{thumbnail ? <Box component="img" src={thumbnail} alt="Thumbnail preview" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Box sx={{ textAlign: 'center', color: '#4f8588' }}><ViewInAr sx={{ fontSize: 46 }} /><Typography sx={{ fontSize: 12 }}>Thumbnail preview</Typography></Box>}</Box><Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}><ImageOutlined sx={{ color: '#18a8a6', fontSize: 20 }} /><Box sx={{ minWidth: 0 }}><Typography sx={{ color: '#173b4a', fontWeight: 700, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name || 'Untitled model'}</Typography><Typography sx={{ color: '#789398', fontSize: 12 }}>{category || 'Category'}{modelFile ? `  |  ${formatFileSize(modelFile.size)}` : ''}</Typography></Box></Box></Box>;
}
