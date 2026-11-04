import { Box, Card, Typography } from '@mui/material';
import { describeWeather, round } from '../utils/weather';

// Prend l'heure courante puis un créneau toutes les 3h (12:00, 15:00, 18:00, 21:00 ...)
function buildSlots(data) {
  const h = data.hourly;
  const start = Math.max(0, h.time.findIndex((t) => t >= data.current.time.slice(0, 13)));
  const slots = [];
  for (let i = start; i < h.time.length && slots.length < 8; i += 3) {
    const hour = Number(h.time[i].slice(11, 13));
    slots.push({
      key: h.time[i],
      time: `${String(hour).padStart(2, '0')}:00`,
      temp: round(h.temperature_2m[i]),
      rain: h.precipitation_probability[i],
      ...describeWeather(h.weather_code[i], hour >= 7 && hour < 19),
    });
  }
  return slots;
}

export default function HourlyCard({ data }) {
  const slots = buildSlots(data);
  return (
    <Card sx={{ p: 2 }}>
      <Typography variant="overline" color="text.secondary" fontWeight={700} sx={{ display: 'block', textAlign: 'center', mb: 1.5 }}>
        Prévisions horaires
      </Typography>
      <Box sx={{ display: 'flex', gap: 1.5, overflowX: 'auto', pb: 0.5, scrollSnapType: 'x proximity' }}>
        {slots.map((s) => (
          <Box
            key={s.key}
            sx={{
              flex: '1 0 72px', scrollSnapAlign: 'start', textAlign: 'center', py: 1.5, borderRadius: 3,
              bgcolor: (t) => t.palette.custom.tile,
            }}
          >
            <Typography variant="caption" color="text.secondary">{s.time}</Typography>
            <Box sx={{ color: s.color, my: 0.75, display: 'grid', placeItems: 'center' }}>
              <s.Icon size={22} />
            </Box>
            <Typography fontWeight={700}>{s.temp}°</Typography>
            <Typography variant="caption" sx={{ color: 'primary.main' }}>{s.rain ?? 0}%</Typography>
          </Box>
        ))}
      </Box>
    </Card>
  );
}
