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
  const url = buildUrl(city);
  const [state, setState] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const refresh = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Erreur API (${response.status})`);
        const data = await response.json();

        if (!controller.signal.aborted) {
          setState({ url, data, loading: false, error: null });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setState((current) => ({
            url,
            data: current?.url === url ? current.data : null,
            loading: false,
            error: error.message,
          }));
        }
      }
    };

    refresh();
    const interval = window.setInterval(refresh, 15 * 60 * 1000);

    return () => {
      window.clearInterval(interval);
      controller.abort();
    };
  }, [url]);

  return state?.url === url ? state : { data: null, loading: true, error: null };
}

export async function searchCities(query, signal) {
  const name = query?.trim();
  if (!name || name.length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=5&language=fr&format=json`;
  const r = await fetch(url, { signal });
  if (!r.ok) throw new Error("La recherche météo est indisponible.");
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
