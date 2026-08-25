import { Box } from '@mui/material';
import { StatCard } from '../components/dashboard/StatCard';
import { WelcomeCard } from '../components/dashboard/WelcomeCard';
import { dashboardStats } from '../data/mockData';

export function Dashboard() {
  return (
    <Box className="dashboard-page">
      <WelcomeCard />
      <Box
        className="stats dashboard-stats"
        sx={{
          width: '100%',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(4, minmax(0, 1fr))',
          },
        }}
      >
        {dashboardStats.map((stat) => (
          <StatCard key={stat.icon} {...stat} />
        ))}
      </Box>
    </Box>
  );
}

export default Dashboard;
