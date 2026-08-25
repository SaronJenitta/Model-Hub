import { Apps, Download, FavoriteBorder, VisibilityOutlined } from '@mui/icons-material';
import { Box, Paper, Typography } from '@mui/material';
import type { DashboardStat } from '../../data/mockData';

type StatCardProps = DashboardStat;

const statIcons: Record<DashboardStat['icon'], typeof Apps> = {
  models: Apps,
  views: VisibilityOutlined,
  downloads: Download,
  likes: FavoriteBorder,
};

export function StatCard({ label, value, icon }: StatCardProps) {
  const Icon = statIcons[icon];

  return (
    <Paper className="stat dashboard-stat-card" elevation={0}>
      <Box>
        <Typography className="stat-label">{label}</Typography>
        <Typography className="stat-value">{value}</Typography>
      </Box>
      <Icon className="stat-icon" aria-hidden="true" />
    </Paper>
  );
}
