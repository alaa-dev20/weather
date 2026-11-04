import { Card, Box, Typography } from '@mui/material';

export default function StatCard({ icon: Icon, label, value, unit, sub, color = 'primary.main' }) {
  return (
    <Card sx={{ p: { xs: 1.5, md: 2 }, height: '100%' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color }}>
        <Icon size={18} />
        <Typography variant="caption" color="text.secondary" fontWeight={500}>{label}</Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5, mt: 1 }}>
        <Typography sx={{ fontSize: { xs: 22, md: 28 }, fontWeight: 700, lineHeight: 1.1 }}>{value}</Typography>
        {unit && <Typography variant="body2" color="text.secondary">{unit}</Typography>}
      </Box>
      {sub && <Typography variant="caption" color="text.secondary">{sub}</Typography>}
    </Card>
  );
}
