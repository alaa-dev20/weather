import { Card, Typography, useTheme } from '@mui/material';
import { Area, AreaChart, CartesianGrid, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { shortDay, round } from '../utils/weather';

export default function TempChart({ daily }) {
  const theme = useTheme();
  const accent = theme.palette.primary.main; // #38BDF8 dark / #2563EB light
  const rows = daily.time.map((d, i) => ({
    day: shortDay(d),
    max: round(daily.temperature_2m_max[i]),
    min: round(daily.temperature_2m_min[i]),
  }));

  return (
    <Card sx={{ p: 2 }}>
      <Typography variant="overline" color="text.secondary" fontWeight={700} sx={{ display: 'block', textAlign: 'center', mb: 1 }}>
        Évolution T° (7 jours)
      </Typography>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <AreaChart data={rows} margin={{ top: 24, right: 16, left: 16, bottom: 0 }}>
            <defs>
              <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity={0.45} />
                <stop offset="100%" stopColor={accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={theme.palette.divider} strokeDasharray="3 3" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} />
            <YAxis hide domain={['dataMin - 3', 'dataMax + 3']} />
            <Tooltip
              formatter={(v, n) => [`${v}°`, n === 'max' ? 'Max' : 'Min']}
              contentStyle={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 12 }}
            />
            <Area type="monotone" dataKey="max" stroke={accent} strokeWidth={3} fill="url(#tempFill)" dot={{ r: 4, fill: accent, strokeWidth: 0 }}>
              <LabelList dataKey="max" position="top" formatter={(v) => `${v}°`} style={{ fill: theme.palette.text.secondary, fontSize: 12 }} />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
