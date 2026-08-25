import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { Button, Paper, Typography } from '@mui/material';
import { useState } from 'react';

type DescriptionCardProps = {
  description: string;
};

export function DescriptionCard({ description }: DescriptionCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Paper elevation={0} sx={{ mt: 2, p: { xs: 2.5, md: 3.5 }, borderRadius: 2, bgcolor: 'rgba(246,253,251,.94)', boxShadow: '0 10px 24px rgba(0,89,98,.08)' }}>
      <Typography variant="h6" sx={{ color: '#173b4a', fontWeight: 700 }}>Description</Typography>
      <Typography sx={{ mt: 1.2, color: '#638087', fontSize: 13, lineHeight: 1.7, display: expanded ? 'block' : '-webkit-box', WebkitLineClamp: expanded ? 'unset' : 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{description}</Typography>
      <Button onClick={() => setExpanded((value) => !value)} endIcon={expanded ? <KeyboardArrowUp /> : <KeyboardArrowDown />} sx={{ mt: 1, p: 0, color: '#1ba3a5', textTransform: 'none' }}>{expanded ? 'Show Less' : 'Show More'}</Button>
    </Paper>
  );
}
