import { Paper, BottomNavigation, BottomNavigationAction } from '@mui/material';
import { NAV_ITEMS } from './Sidebar';

// Visible uniquement < md (mobile)
export default function BottomNav({ active, onChange }) {
  return (
    <Paper
      elevation={8}
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'fixed', left: 12, right: 12, bottom: 12, zIndex: 10,
        borderRadius: 4, overflow: 'hidden',
      }}
    >
      <BottomNavigation showLabels={false} value={active} onChange={(_, v) => onChange(v)} sx={{ bgcolor: 'background.paper' }}>
        {NAV_ITEMS.map(({ id, label, Icon }) => (
          <BottomNavigationAction key={id} value={id} aria-label={label} icon={<Icon size={22} />} />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
