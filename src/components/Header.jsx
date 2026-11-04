import { Avatar, Box, IconButton, Typography } from '@mui/material';
import { Moon, Sun } from 'lucide-react';
import { useThemeMode } from '../context/ThemeContext';
import CitySearch from './CitySearch';

export default function Header({ city, onSelectCity }) {
  const { mode, toggle } = useThemeMode();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: { xs: 0, md: 1.5 }, bgcolor: { md: 'background.paper' }, borderRadius: 4 }}>
      <Box sx={{ display: { xs: 'block', md: 'none' }, flexGrow: 1, minWidth: 0 }}>
        <Typography variant="h6" fontWeight={700} noWrap>{city.name}</Typography>
      </Box>

      <CitySearch onSelectCity={onSelectCity} sx={{ display: { xs: 'none', md: 'block' }, flexGrow: 1, maxWidth: 480 }} />

      <Box sx={{ flexGrow: { xs: 0, md: 1 } }} />
      <IconButton
        onClick={toggle}
        aria-label="Changer de thème"
        sx={{ border: 1, borderColor: 'primary.main', color: 'primary.main', width: 40, height: 40 }}
      >
        {mode === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      </IconButton>
      <Avatar sx={{ display: { xs: 'none', md: 'flex' }, bgcolor: 'primary.main', width: 40, height: 40, fontSize: 14, fontWeight: 700, color: '#0B1220' }}>WA</Avatar>
    </Box>
  );
}
