import { Add, CheckCircle, ChevronRight, Close, CloudUpload, ImageOutlined } from '@mui/icons-material';
import { Box, Button, Chip, FormControl, IconButton, InputLabel, LinearProgress, MenuItem, Paper, Select, Stack, TextField, Typography } from '@mui/material';
import { ChangeEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ModelPreview } from '../components/models/ModelPreview';
import { ModelUploadDropzone } from '../components/models/ModelUploadDropzone';
import { modelCategories } from '../data/mockData';

const maxFileSize = 100 * 1024 * 1024;
const maxThumbnailSize = 5 * 1024 * 1024;

export default function UploadModel() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [modelFile, setModelFile] = useState<File | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);

  useEffect(() => {
    if (!thumbnail) { setThumbnailUrl(''); return undefined; }
    const url = URL.createObjectURL(thumbnail);
    setThumbnailUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [thumbnail]);

  useEffect(() => {
    if (!isUploading) return undefined;
    const timer = window.setInterval(() => setProgress((value) => Math.min(value + 20, 100)), 180);
    return () => window.clearInterval(timer);
  }, [isUploading]);

  const handleModelFile = (file: File | null) => {
    if (file && file.size > maxFileSize) setErrors((current) => ({ ...current, modelFile: 'The model file must be smaller than 100 MB.' }));
    else { setErrors((current) => ({ ...current, modelFile: '' })); setModelFile(file); }
  };

  const handleThumbnail = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) setErrors((current) => ({ ...current, thumbnail: 'Choose a valid image file.' }));
    else if (file.size > maxThumbnailSize) setErrors((current) => ({ ...current, thumbnail: 'The thumbnail must be smaller than 5 MB.' }));
    else { setErrors((current) => ({ ...current, thumbnail: '' })); setThumbnail(file); }
  };

  const addTag = () => {
    const value = tagInput.trim();
    if (value && !tags.includes(value)) setTags((current) => [...current, value]);
    setTagInput('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Model name is required.';
    if (!category) nextErrors.category = 'Category is required.';
    if (!modelFile) nextErrors.modelFile = 'Select a GLB or GLTF file.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setUploaded(false);
    setProgress(0);
    setIsUploading(true);
  };

  useEffect(() => {
    if (progress === 100 && isUploading) { setIsUploading(false); setUploaded(true); }
  }, [isUploading, progress]);

  return <Box className="page" sx={{ minWidth: 0 }}><Box sx={{ display: 'flex', alignItems: 'center', gap: .5, mb: 2, color: '#729096', fontSize: 14 }}><span>Home</span><ChevronRight fontSize="small" /><strong style={{ color: '#197e83' }}>Upload Model</strong></Box><Box sx={{ mb: 3 }}><Typography variant="h4" sx={{ color: 'white', fontWeight: 700, fontSize: { xs: 26, md: 32 } }}>Upload Model</Typography><Typography sx={{ mt: .6, color: 'rgba(255,255,255,.78)', fontSize: 14 }}>Add a new 3D asset to your ModelHub library.</Typography></Box><Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.35fr) minmax(280px, .65fr)' }, gap: 2 }}><Paper elevation={0} sx={{ p: { xs: 2, sm: 3 }, bgcolor: 'rgba(246,253,251,.94)', borderRadius: 2, boxShadow: '0 10px 24px rgba(0,89,98,.1)' }}><Typography sx={{ color: '#173b4a', fontWeight: 700, fontSize: 18, mb: 2 }}>Model details</Typography><Stack spacing={2}><TextField label="Model Name" value={name} onChange={(event) => setName(event.target.value)} error={Boolean(errors.name)} helperText={errors.name} required fullWidth /><TextField label="Description" value={description} onChange={(event) => setDescription(event.target.value)} multiline minRows={4} fullWidth placeholder="Describe the model and how it can be used." /><FormControl fullWidth required error={Boolean(errors.category)}><InputLabel>Category</InputLabel><Select label="Category" value={category} onChange={(event) => setCategory(event.target.value)}>{modelCategories.filter((item) => item !== 'All').map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</Select>{errors.category && <Typography sx={{ mt: .5, ml: 1.5, color: '#d32f2f', fontSize: 12 }}>{errors.category}</Typography>}</FormControl><Box><Typography sx={{ mb: .8, color: '#39555f', fontSize: 13, fontWeight: 600 }}>Dimensions</Typography><TextField value={dimensions} onChange={(event) => setDimensions(event.target.value)} fullWidth placeholder="e.g. 80 x 70 x 85 cm" /></Box><Box><Typography sx={{ mb: .8, color: '#39555f', fontSize: 13, fontWeight: 600 }}>Tags</Typography><Box sx={{ display: 'flex', gap: 1 }}><TextField value={tagInput} onChange={(event) => setTagInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addTag(); } }} fullWidth placeholder="Add a tag" /><Button type="button" onClick={addTag} variant="outlined" sx={{ minWidth: 48, borderColor: 'rgba(42,137,143,.3)', color: '#168f92' }} aria-label="Add tag"><Add /></Button></Box>{tags.length > 0 && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: .7, mt: 1 }}>{tags.map((tag) => <Chip key={tag} label={tag} onDelete={() => setTags((current) => current.filter((item) => item !== tag))} sx={{ bgcolor: '#ddf5f0', color: '#176d74' }} />)}</Box>}</Box><Box><Typography sx={{ mb: .8, color: '#39555f', fontSize: 13, fontWeight: 600 }}>3D model file <span style={{ color: '#d32f2f' }}>*</span></Typography><ModelUploadDropzone file={modelFile} error={errors.modelFile} onFileChange={handleModelFile} /></Box><Box><Typography sx={{ mb: .8, color: '#39555f', fontSize: 13, fontWeight: 600 }}>Thumbnail image</Typography><Button component="label" variant="outlined" startIcon={<ImageOutlined />} sx={{ minHeight: 44, borderColor: 'rgba(42,137,143,.3)', color: '#168f92', textTransform: 'none' }}>Choose image<input type="file" hidden accept="image/*" onChange={handleThumbnail} /></Button>{errors.thumbnail && <Typography sx={{ mt: .7, color: '#b94759', fontSize: 12 }}>{errors.thumbnail}</Typography>}{thumbnail && <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}><Typography sx={{ color: '#638087', fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis' }}>{thumbnail.name}</Typography><IconButton size="small" aria-label="Remove thumbnail" onClick={() => setThumbnail(null)}><Close fontSize="small" /></IconButton></Box>}</Box></Stack><Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 3, pt: 2, borderTop: '1px solid rgba(42,137,143,.14)' }}><Button type="button" onClick={() => navigate('/models')} sx={{ color: '#638087', textTransform: 'none' }}>Cancel</Button><Button type="submit" disabled={isUploading} startIcon={uploaded ? <CheckCircle /> : <CloudUpload />} sx={{ minWidth: 140, color: 'white', bgcolor: '#1cc0b9', textTransform: 'none', '&:hover': { bgcolor: '#13aaa5' }, '&.Mui-disabled': { bgcolor: '#8bcfca', color: 'white' } }}>{uploaded ? 'Uploaded' : isUploading ? 'Uploading...' : 'Upload Model'}</Button></Box>{isUploading && <Box sx={{ mt: 2 }}><LinearProgress variant="determinate" value={progress} sx={{ height: 6, borderRadius: 3, bgcolor: '#d6efeb', '& .MuiLinearProgress-bar': { bgcolor: '#1cc0b9' } }} /><Typography sx={{ mt: .6, color: '#789398', fontSize: 12 }}>Preparing your model... {progress}%</Typography></Box>}</Paper><ModelPreview modelFile={modelFile} thumbnail={thumbnailUrl} name={name} category={category} /></Box></Box>;
}
