import { useEffect, useState } from 'react';

export const DEFAULT_CITY = { name: 'Casablanca', country: 'Maroc', latitude: 33.5731, longitude: -7.5898, timezone: 'Africa/Casablanca' };


const buildUrl = ({ latitude, longitude, timezone }) =>
  'https://api.open-meteo.com/v1/forecast' +
  `?latitude=${latitude}&longitude=${longitude}` +
  '&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day' +
  '&hourly=temperature_2m,precipitation_probability,weather_code' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
  `&timezone=${encodeURIComponent(timezone || 'auto')}`;

export function useWeather(city) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    const refresh = () => fetch(buildUrl(city), { signal: controller.signal })
        .then((r) => {
          if (!r.ok) throw new Error(`Erreur API (${r.status})`);
          return r.json();
        })
        .then((data) => setState({ data, loading: false, error: null }))
        .catch((e) => {
          if (e.name !== 'AbortError') setState((s) => ({ ...s, loading: false, error: e.message }));
        });
    refresh();
    const interval = window.setInterval(refresh, 15 * 60 * 1000);

    return () => { window.clearInterval(interval); controller.abort(); };
  }, [city.latitude, city.longitude, city.timezone]);

  return state;
}



export async function searchCities(query, signal) {
  if (!query || query.trim().length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=fr&format=json`;
  const r = await fetch(url, { signal });
  if (!r.ok) return [];
  const json = await r.json();
  return (json.results || []).map((c) => ({
    name: c.name,
    country: c.country || '',
    latitude: c.latitude,
    longitude: c.longitude,
    timezone: c.timezone,
  }));
}

export async function locateCity(latitude, longitude, signal) {
  const position = {
    name: 'Ma position',
    country: '',
    latitude,
    longitude,
    timezone: 'auto',
  };
  const url = 'https://api.bigdatacloud.net/data/reverse-geocode-client' +
    `?latitude=${latitude}&longitude=${longitude}&localityLanguage=fr`;
  try {
    const response = await fetch(url, { signal });
    if (!response.ok) return position;
    const place = await response.json();
    return {
      ...position,
      name: place.city || place.locality || place.principalSubdivision || position.name,
      country: place.countryName || '',
    };
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    return position;
  }
}
