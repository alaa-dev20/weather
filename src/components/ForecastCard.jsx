import { Box, Card, Typography } from '@mui/material';
import { describeWeather, longDay, round } from '../utils/weather';

export default function ForecastCard({ daily }) {
  return (
    <Card sx={{ p: 2, height: '100%' }}>
      <Typography variant="overline" color="text.secondary" fontWeight={700} sx={{ display: 'block', textAlign: 'center', mb: 1 }}>
        Prévisions 7 jours
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {daily.time.map((date, i) => {
          const { label, Icon, color } = describeWeather(daily.weather_code[i]);
          return (
            <Box
              key={date}
              sx={{
                display: 'grid', gridTemplateColumns: { xs: '1fr 28px 1fr', sm: '1.1fr 28px 1.4fr 1fr' },
                alignItems: 'center', gap: 1.5, px: 1.5, py: 1.25, borderRadius: 3,
                bgcolor: (t) => t.palette.custom.tile,
              }}
            >
              <Typography fontWeight={600} noWrap>{longDay(date, i)}</Typography>
              <Box sx={{ color, display: 'grid', placeItems: 'center' }}><Icon size={20} /></Box>
              <Typography variant="body2" color="text.secondary" noWrap sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'center' }}>
                {label}
              </Typography>
              <Typography fontWeight={700} sx={{ textAlign: 'right' }} noWrap>
                {round(daily.temperature_2m_max[i])}° / {round(daily.temperature_2m_min[i])}°
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Card>
  );
}
