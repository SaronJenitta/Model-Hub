import { Canvas } from '@react-three/fiber';
import { ViewInAr } from '@mui/icons-material';
import { Box, Button, CircularProgress, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { Component, Suspense, useRef, useState, type ReactNode } from 'react';
import { ViewerToolbar, type ViewerMode } from './ViewerToolbar';

// Drei's runtime is compatible with this CRA setup, but its current declarations require TypeScript 5.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { Environment, OrbitControls, useGLTF } = require('@react-three/drei');

type ControlsHandle = { reset: () => void; target: { set: (x: number, y: number, z: number) => void }; object: { position: { set: (x: number, y: number, z: number) => void } }; update: () => void };

type ModelViewerProps = { modelUrl: string; imageUrl?: string };

type SceneProps = { modelUrl: string };
function ModelScene({ modelUrl }: SceneProps) {
  const { scene } = useGLTF(modelUrl);
  return <primitive object={scene} position={[0, -1, 0]} scale={1.8} />;
}

function LoadingState() {
  return <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#168f92', gap: 1 }}><CircularProgress size={30} /><Typography variant="body2">Loading 3D model...</Typography></Box>;
}

type BoundaryProps = { children: ReactNode; onRetry: () => void };
type BoundaryState = { hasError: boolean };
class ErrorBoundaryBase extends Component<BoundaryProps, BoundaryState> {
  public state: BoundaryState = { hasError: false };
  static getDerivedStateFromError(): BoundaryState { return { hasError: true }; }
  componentDidUpdate(previousProps: BoundaryProps) { if (previousProps.children !== this.props.children && this.state.hasError) this.setState({ hasError: false }); }
  render() { return this.props.children; }
}

class ViewerErrorBoundary extends ErrorBoundaryBase {
  render() {
    if (this.state.hasError) return <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#54767a', gap: 1.5, p: 3, textAlign: 'center' }}><Typography variant="h6">Unable to load 3D model</Typography><Button variant="contained" onClick={this.props.onRetry} sx={{ bgcolor: '#18b9b0', textTransform: 'none' }}>Retry</Button></Box>;
    return this.props.children;
  }
}

export function ModelViewer({ modelUrl, imageUrl }: ModelViewerProps) {
  const [mode, setMode] = useState<ViewerMode>('rotate');
  const [view, setView] = useState<'3d' | 'ar'>('3d');
  const [retryKey, setRetryKey] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const controlsRef = useRef<ControlsHandle | null>(null);
  const viewerRef = useRef<HTMLDivElement>(null);

  const reset = () => controlsRef.current?.reset();
  const fitView = () => { if (controlsRef.current) { controlsRef.current.target.set(0, 0, 0); controlsRef.current.object.position.set(3.8, 2.5, 5); controlsRef.current.update(); } };
  const screenshot = () => { const canvas = viewerRef.current?.querySelector('canvas'); if (!canvas) return; const link = document.createElement('a'); link.download = 'modelhub-model.png'; link.href = canvas.toDataURL('image/png'); link.click(); };
  const fullscreen = () => { if (viewerRef.current && !document.fullscreenElement) void viewerRef.current.requestFullscreen(); else if (document.fullscreenElement) void document.exitFullscreen(); };

  return <Box ref={viewerRef} sx={{ position: 'relative', height: { xs: 390, sm: 480, md: 560 }, overflow: 'hidden', borderRadius: 2, bgcolor: '#e1f2ef', background: 'linear-gradient(135deg,#d8f0ed,#f4faf3 50%,#d3eeeb)' }}>
    {view === '3d' ? imageUrl && !imageFailed ? <Box component="img" src={imageUrl} alt="3D model preview" onError={() => setImageFailed(true)} sx={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} /> : <ViewerErrorBoundary key={`${modelUrl}-${retryKey}`} onRetry={() => setRetryKey((key) => key + 1)}><Suspense fallback={<LoadingState />}><Canvas shadows camera={{ position: [3.8, 2.5, 5], fov: 42 }} gl={{ preserveDrawingBuffer: true }}><ambientLight intensity={1.3} /><directionalLight castShadow position={[4, 6, 3]} intensity={2} shadow-mapSize={[1024, 1024]} /><Environment preset="studio" /><ModelScene modelUrl={modelUrl} /><OrbitControls ref={controlsRef} enableRotate={mode === 'rotate'} enablePan={mode === 'pan'} enableZoom={mode === 'zoom'} /></Canvas></Suspense></ViewerErrorBoundary> : <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#3d696e' }}><ViewInAr sx={{ fontSize: 44, color: '#19ada9', mb: 1 }} /><Typography>AR preview coming soon</Typography></Box>}
    <ViewerToolbar activeMode={mode} onModeChange={setMode} onFitView={fitView} onReset={reset} onFullscreen={fullscreen} onScreenshot={screenshot} />
    <ToggleButtonGroup exclusive value={view} onChange={(_, value: '3d' | 'ar' | null) => value && setView(value)} size="small" sx={{ position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-50%)', bgcolor: 'rgba(255,255,255,.9)', p: 0.4, borderRadius: 1.5 }}><ToggleButton value="3d" sx={{ textTransform: 'none', border: 0, '&.Mui-selected': { bgcolor: '#e6f8f4', color: '#168f92' } }}>3D View</ToggleButton><ToggleButton value="ar" sx={{ textTransform: 'none', border: 0, '&.Mui-selected': { bgcolor: '#e6f8f4', color: '#168f92' } }}>AR View</ToggleButton></ToggleButtonGroup>
  </Box>;
}
