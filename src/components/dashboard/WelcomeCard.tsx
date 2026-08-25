import { CelebrationOutlined } from '@mui/icons-material';
import { Box, Paper, Typography } from '@mui/material';
import { dashboardWelcome } from '../../data/mockData';

export function WelcomeCard() {
  return (
    <Paper className="welcome dashboard-welcome-card" elevation={0}>
      <Box>
        <Typography variant="h5" component="h1">
          {dashboardWelcome.title} <CelebrationOutlined className="welcome-icon" />
        </Typography>
        <Typography>{dashboardWelcome.description}</Typography>
      </Box>
    </Paper>
  );
}
