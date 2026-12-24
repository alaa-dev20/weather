import { Box, IconButton, Tooltip } from '@mui/material';
import { CloudSun, Home, Search, Bookmark, Settings } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'home', label: 'Accueil', Icon: Home },
  { id: 'search', label: 'Recherche', Icon: Search },
  { id: 'saved', label: 'Favoris', Icon: Bookmark },
  { id: 'settings', label: 'Réglages', Icon: Settings },
];

export default function Sidebar({ active, onChange }) {
  return (
    <Box
      component="nav"
      aria-label="Navigation météo"
      sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1.5,
        width: 72,
        flexShrink: 0,
        py: 2.5,
        bgcolor: 'background.paper',
        borderRadius: 4,
        position: 'sticky',
        top: 16,
        height: 'calc(100vh - 32px)',
      }}
    >
      <Box sx={{ color: 'primary.main', mb: 2, display: 'grid', placeItems: 'center' }}>
        <CloudSun size={30} />
      </Box>
      {NAV_ITEMS.slice(0, 3).map(({ id, label, Icon }) => (
        <Tooltip key={id} title={label} placement="right">
          <IconButton
            aria-label={label}
            aria-current={active === id ? 'page' : undefined}
            onClick={() => onChange(id)}
            sx={{
              width: 44, height: 44, borderRadius: 3,
              color: active === id ? 'primary.main' : 'text.secondary',
              bgcolor: active === id ? 'action.selected' : 'transparent',
            }}
          >

            <Icon size={22} />
          </IconButton>
        </Tooltip>
      ))}

      
      <Box sx={{ flexGrow: 1 }} />
      <Tooltip title="Réglages" placement="right">
        <IconButton aria-label="Réglages" aria-current={active === 'settings' ? 'page' : undefined} onClick={() => onChange('settings')} sx={{ color: 'text.secondary' }}>
          <Settings size={22} />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
