import { CameraAlt, Fullscreen, PanToolAlt, RestartAlt, ViewInAr, ZoomIn } from '@mui/icons-material';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';

export type ViewerMode = 'rotate' | 'pan' | 'zoom';

type ViewerToolbarProps = {
  activeMode: ViewerMode;
  onModeChange: (mode: ViewerMode) => void;
  onFitView: () => void;
  onReset: () => void;
  onFullscreen: () => void;
  onScreenshot: () => void;
};

export function ViewerToolbar({ activeMode, onModeChange, onFitView, onReset, onFullscreen, onScreenshot }: ViewerToolbarProps) {
  const controls = [
    { label: 'Rotate', icon: <RestartAlt />, action: () => onModeChange('rotate'), mode: 'rotate' as const },
    { label: 'Pan', icon: <PanToolAlt />, action: () => onModeChange('pan'), mode: 'pan' as const },
    { label: 'Zoom', icon: <ZoomIn />, action: () => onModeChange('zoom'), mode: 'zoom' as const },
  ];

  return (
    <Box sx={{ position: 'absolute', top: 24, left: 24, zIndex: 2, p: 0.75, width: 72, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 2, bgcolor: 'rgba(255,255,255,.9)', boxShadow: '0 5px 16px rgba(47,108,111,.14)' }}>
      {controls.map(({ label, icon, action, mode }) => (
        <Box key={label} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Tooltip title={label} placement="right">
            <IconButton aria-label={label} onClick={action} sx={{ color: activeMode === mode ? '#0b9c9d' : '#4f8588', bgcolor: activeMode === mode ? '#e5f8f4' : 'transparent' }}>{icon}</IconButton>
          </Tooltip>
          <Typography sx={{ mb: 0.5, color: '#477579', fontSize: 10 }}>{label}</Typography>
        </Box>
      ))}
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><Tooltip title="Fit View" placement="right"><IconButton aria-label="Fit View" onClick={onFitView} sx={{ color: '#4f8588' }}><ViewInAr /></IconButton></Tooltip><Typography sx={{ mb: 0.5, color: '#477579', fontSize: 10 }}>Fit View</Typography></Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><Tooltip title="Reset" placement="right"><IconButton aria-label="Reset" onClick={onReset} sx={{ color: '#4f8588' }}><RestartAlt /></IconButton></Tooltip><Typography sx={{ mb: 0.5, color: '#477579', fontSize: 10 }}>Reset</Typography></Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><Tooltip title="Fullscreen" placement="right"><IconButton aria-label="Fullscreen" onClick={onFullscreen} sx={{ color: '#4f8588' }}><Fullscreen /></IconButton></Tooltip><Typography sx={{ mb: 0.5, color: '#477579', fontSize: 10 }}>Fullscreen</Typography></Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><Tooltip title="Screenshot" placement="right"><IconButton aria-label="Screenshot" onClick={onScreenshot} sx={{ color: '#4f8588' }}><CameraAlt /></IconButton></Tooltip><Typography sx={{ color: '#477579', fontSize: 10 }}>Shot</Typography></Box>
    </Box>
  );
}
