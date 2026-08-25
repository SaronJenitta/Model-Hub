import { CloudUpload, Description, Close } from '@mui/icons-material';
import { Box, IconButton, Typography } from '@mui/material';
import { ChangeEvent, DragEvent, useRef, useState } from 'react';

type ModelUploadDropzoneProps = {
  file: File | null;
  error?: string;
  onFileChange: (file: File | null) => void;
};

const acceptedExtensions = ['.glb', '.gltf'];

export function ModelUploadDropzone({ file, error, onFileChange }: ModelUploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const selectFile = (candidate: File | undefined) => {
    if (!candidate) return;
    const extension = `.${candidate.name.split('.').pop()?.toLowerCase()}`;
    if (acceptedExtensions.includes(extension)) onFileChange(candidate);
    else onFileChange(null);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    selectFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    selectFile(event.dataTransfer.files[0]);
  };

  return <Box>
    <input ref={inputRef} type="file" hidden accept=".glb,.gltf,model/gltf-binary,model/gltf+json" onChange={handleInputChange} />
    {file ? <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2, border: '1px solid rgba(42,137,143,.22)', borderRadius: 1.5, bgcolor: 'rgba(235,250,247,.8)' }}><Box sx={{ width: 42, height: 42, display: 'grid', placeItems: 'center', borderRadius: 1, bgcolor: '#d1f2ec', color: '#149b9d' }}><Description /></Box><Box sx={{ minWidth: 0, flex: 1 }}><Typography sx={{ color: '#173b4a', fontWeight: 700, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</Typography><Typography sx={{ color: '#789398', fontSize: 12 }}>{formatFileSize(file.size)}</Typography></Box><IconButton aria-label="Remove model file" onClick={() => onFileChange(null)} sx={{ color: '#6e8d93' }}><Close /></IconButton></Box> : <Box role="button" tabIndex={0} onClick={() => inputRef.current?.click()} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click(); }} onDragEnter={(event) => { event.preventDefault(); setIsDragging(true); }} onDragOver={(event) => event.preventDefault()} onDragLeave={() => setIsDragging(false)} onDrop={handleDrop} sx={{ minHeight: 174, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', p: 2, textAlign: 'center', border: `1.5px dashed ${isDragging ? '#13b9b4' : error ? '#d85f6c' : 'rgba(42,137,143,.3)'}`, borderRadius: 1.5, bgcolor: isDragging ? 'rgba(213,250,244,.8)' : 'rgba(235,250,247,.52)', cursor: 'pointer', transition: 'background .2s ease, border-color .2s ease', '&:hover': { bgcolor: 'rgba(213,250,244,.8)', borderColor: '#13b9b4' } }}><CloudUpload sx={{ fontSize: 38, color: '#19aaa7', mb: 1 }} /><Typography sx={{ color: '#173b4a', fontWeight: 700, fontSize: 14 }}>Drop your 3D model here</Typography><Typography sx={{ mt: .5, color: '#789398', fontSize: 12 }}>or click to browse GLB or GLTF files</Typography><Typography sx={{ mt: 1.5, color: '#91a7aa', fontSize: 11 }}>Maximum file size: 100 MB</Typography></Box>}
    {error && <Typography sx={{ mt: .7, color: '#b94759', fontSize: 12 }}>{error}</Typography>}
  </Box>;
}

export function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
