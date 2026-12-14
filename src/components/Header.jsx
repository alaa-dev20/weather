import { Alert, Avatar, Box, IconButton, Tooltip, Typography } from '@mui/material';
import { LocateFixed, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useThemeMode } from '../context/ThemeContext';
import { locateCity } from '../hooks/useWeather';
import CitySearch from './CitySearch';

export default function Header({ city, onSelectCity }) {
  const { mode, toggle } = useThemeMode();
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('La géolocalisation n’est pas disponible sur cet appareil.');
      return;
    }
    setLocating(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const controller = new AbortController();
        onSelectCity(await locateCity(coords.latitude, coords.longitude, controller.signal));
      } catch (error) {
        setLocationError(error.message || 'Impossible de trouver votre ville.');
      } finally { setLocating(false); }
    }, (error) => {
      setLocationError(error.code === 1 ? 'Autorisez la localisation dans votre navigateur pour continuer.' : 'Position introuvable. Vérifiez les réglages de localisation.');
      setLocating(false);
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: { xs: 0, md: 1.5 }, bgcolor: { md: 'background.paper' }, borderRadius: 4 }}>
      <Box sx={{ display: { xs: 'block', md: 'none' }, flexGrow: 1, minWidth: 0 }}>
        <Typography variant="h6" fontWeight={700} noWrap>{city.name}</Typography>
      </Box>

      <CitySearch onSelectCity={onSelectCity} sx={{ display: { xs: 'none', md: 'block' }, flexGrow: 1, maxWidth: 480 }} />

      <Box sx={{ flexGrow: { xs: 0, md: 1 } }} />
      <Tooltip title="Utiliser ma position · coordonnées envoyées à BigDataCloud pour identifier la ville">
        <span>
          <IconButton onClick={useMyLocation} disabled={locating} aria-label="Utiliser ma position" sx={{ border: 1, borderColor: 'divider', width: 40, height: 40 }}>
            <LocateFixed size={18} />
          </IconButton>
        </span>
      </Tooltip>
      <IconButton
        onClick={toggle}
        aria-label="Changer de thème"
        sx={{ border: 1, borderColor: 'primary.main', color: 'primary.main', width: 40, height: 40 }}
      >
        {mode === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      </IconButton>
      <Avatar sx={{ display: { xs: 'none', md: 'flex' }, bgcolor: 'primary.main', width: 40, height: 40, fontSize: 14, fontWeight: 700, color: '#0B1220' }}>WA</Avatar>
      {locationError && <Alert severity="warning" onClose={() => setLocationError('')} sx={{ position: 'absolute', top: 72, right: 16, zIndex: 2 }}>{locationError}</Alert>}
    </Box>
  );
}
