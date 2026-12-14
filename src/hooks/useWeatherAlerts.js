import { useEffect, useState } from 'react';

const PREF_KEY = 'weather-alerts-enabled';
const isSevereCode = (code) => [65, 67, 82, 86, 95, 96, 99].includes(code);

function cityClock(timezone) {
  const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' };
  if (timezone && timezone !== 'auto') options.timeZone = timezone;
  const parts = new Intl.DateTimeFormat('en-CA', options).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return { date: `${values.year}-${values.month}-${values.day}`, hour: `${values.year}-${values.month}-${values.day}T${values.hour}:00` };
}

export function getWeatherAlerts(data, timezone) {
  if (!data?.current || !data?.daily) return [];
  const alerts = [];
  if (data.current.wind_speed_10m >= 55) alerts.push({ id: 'wind', title: 'Vent fort', body: `Vent à ${Math.round(data.current.wind_speed_10m)} km/h.` });
  if (data.daily.temperature_2m_max?.[0] >= 40) alerts.push({ id: 'heat', title: 'Forte chaleur', body: `Jusqu’à ${Math.round(data.daily.temperature_2m_max[0])}° aujourd’hui.` });

  const hourly = data.hourly;
  if (hourly?.time && hourly?.weather_code) {
    const now = cityClock(timezone).hour;
    const start = hourly.time.findIndex((time) => time >= now);
    const from = Math.max(0, start);
    const end = Math.min(hourly.time.length, from + 12);
    const severeIndex = hourly.weather_code.findIndex((code, i) => i >= from && i < end && isSevereCode(code));
    if (severeIndex >= 0) alerts.push({ id: 'storm', title: 'Risque de météo dangereuse', body: `Orage ou fortes précipitations prévues vers ${hourly.time[severeIndex].slice(11, 16)}.` });
    const rainIndex = hourly.precipitation_probability?.findIndex((probability, i) => i >= from && i < end && probability >= 75) ?? -1;
    if (rainIndex >= 0 && !alerts.some((alert) => alert.id === 'storm')) alerts.push({ id: 'rain', title: 'Pluie probable', body: `Risque de pluie de ${hourly.precipitation_probability[rainIndex]}% vers ${hourly.time[rainIndex].slice(11, 16)}.` });
  }
  return alerts;
}

export function useWeatherAlerts(city, data) {
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(PREF_KEY) === 'true'; } catch { return false; }
  });
  const alerts = getWeatherAlerts(data, city.timezone);

  useEffect(() => {
    try { localStorage.setItem(PREF_KEY, String(enabled)); } catch { /* storage may be unavailable */ }
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !alerts.length || !('Notification' in window) || Notification.permission !== 'granted') return;
    const date = cityClock(city.timezone).date;
    let sent = [];
    try { sent = JSON.parse(localStorage.getItem('weather-alerts-sent') || '[]'); } catch { sent = []; }
    for (const alert of alerts) {
      const key = `${city.latitude},${city.longitude}:${date}:${alert.id}`;
      if (sent.includes(key)) continue;
      new Notification(`${alert.title} · ${city.name}`, { body: alert.body, tag: key });
      sent.push(key);
    }
    try { localStorage.setItem('weather-alerts-sent', JSON.stringify(sent.slice(-100))); } catch { /* storage may be unavailable */ }
  }, [enabled, alerts, city]);

  const enableAlerts = async () => {
    if (!('Notification' in window)) return { enabled: false, error: 'Les notifications ne sont pas disponibles dans ce navigateur.' };
    const permission = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission;
    if (permission !== 'granted') return { enabled: false, error: 'Autorisez les notifications dans votre navigateur pour recevoir les alertes.' };
    setEnabled(true);
    return { enabled: true };
  };

  return { alerts, alertsEnabled: enabled, enableAlerts, disableAlerts: () => setEnabled(false) };
}
