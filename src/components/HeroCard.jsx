import { Box, Card, Chip, IconButton, Typography } from '@mui/material';
import { Star } from 'lucide-react';
import { useThemeMode } from '../context/ThemeContext';
import { describeWeather, round } from '../utils/weather';
import darkImg from '../assets/casablanca-dark.png';
import lightImg from '../assets/casablanca-light.png';

export default function HeroCard({ city, current, today, isFavorite, onToggleFavorite }) {
  const { mode } = useThemeMode();
  const { label, Icon } = describeWeather(current.weather_code, current.is_day === 1);
  const isDark = mode === 'dark';

  return (
    <Card
      sx={{
        position: 'relative', overflow: 'hidden', minHeight: { xs: 150, md: 230 },
        backgroundImage: `url(${isDark ? darkImg : lightImg})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}
    >
      {/* Overlay opacité 0.25–0.40 selon le thème */}
      <Box sx={{ position: 'absolute', inset: 0, bgcolor: isDark ? 'rgba(11,18,32,0.40)' : 'rgba(255,255,255,0.25)' }} />

      <Box sx={{ position: 'relative', p: { xs: 2, md: 3 }, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <Typography variant="h5" fontWeight={700}>{city.name}</Typography>
            <Typography variant="body2" color="text.secondary">{city.country} • {label}</Typography>
          </Box>
          <Typography sx={{ display: { xs: 'block', md: 'none' } }} variant="body2" color="text.secondary">{label}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton size="small" onClick={onToggleFavorite} aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'} sx={{ color: isFavorite ? '#F59E0B' : 'text.secondary' }}>
            <Star size={20} fill={isFavorite ? '#F59E0B' : 'none'} />
          </IconButton>
          <Chip
            size="small"
            label={`Max: ${round(today.max)}° Min: ${round(today.min)}°`}
            sx={{ bgcolor: isDark ? 'rgba(11,18,32,0.7)' : '#fff', fontWeight: 600, color: 'text.primary' }}
          />
          </Box>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Box>
            <Typography sx={{ fontSize: { xs: 52, md: 72 }, fontWeight: 800, lineHeight: 1 }}>
              {round(current.temperature_2m)}°C
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Ressenti {round(current.apparent_temperature)}°C
            </Typography>
          </Box>
          <Box sx={{ color: 'primary.main', display: 'grid' }}>
            <Icon size={64} strokeWidth={1.6} />
          </Box>
        </Box>
      </Box>
    </Card>
  );
}
