import { useState } from 'react';
import { Alert, Box, Skeleton } from '@mui/material';
import { Droplets, Wind, Thermometer, CloudRain } from 'lucide-react';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import Header from './components/Header';
import HeroCard from './components/HeroCard';
import StatCard from './components/StatCard';
import HourlyCard from './components/HourlyCard';
import TempChart from './components/TempChart';
import ForecastCard from './components/ForecastCard';
import { SearchView, SavedView, SettingsView } from './components/Views';
import { useFavorites } from './hooks/useFavorites';
import { useWeatherAlerts } from './hooks/useWeatherAlerts';
import { DEFAULT_CITY, useWeather } from './hooks/useWeather';
import { round } from './utils/weather';



export default function App() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [nav, setNav] = useState('home');
  const { data, loading, error } = useWeather(city);
  const { favorites, isFavorite, toggleFavorite, clearFavorites } = useFavorites();
  const { alerts, alertsEnabled, enableAlerts, disableAlerts } = useWeatherAlerts(city, data);

  const selectCity = (c) => { setCity(c); setNav('home'); };

  const c = data?.current;
  const d = data?.daily;

  return (
    <Box sx={{ display: 'flex', gap: 2, p: { xs: 2, md: 2 }, pb: { xs: 12, md: 2 }, minHeight: '100vh', maxWidth: 1400, mx: 'auto' }}>
      <Sidebar active={nav} onChange={setNav} />

      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Header city={city} onSelectCity={selectCity} />

        {nav === 'search' && <SearchView onSelectCity={selectCity} />}
        {nav === 'saved' && <SavedView favorites={favorites} onSelectCity={selectCity} onRemove={toggleFavorite} />}
        {nav === 'settings' && <SettingsView onClearFavorites={clearFavorites} hasFavorites={favorites.length > 0} alertsEnabled={alertsEnabled} onEnableAlerts={enableAlerts} onDisableAlerts={disableAlerts} weatherAlerts={alerts} />}


        {nav === 'home' && error && <Alert severity="error">Impossible de charger la météo : {error}</Alert>}
        {nav === 'home' && alerts.map((alert) => <Alert severity="warning" key={alert.id}><strong>{alert.title} :</strong> {alert.body}</Alert>)}

        {nav === 'home' && loading && !data && (
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' } }}>
            <Skeleton variant="rounded" height={230} />
            <Skeleton variant="rounded" height={230} />
          </Box>
        )}

        {nav === 'home' && data && (
          <Box
            sx={{
              display: 'grid', gap: 2, alignItems: 'start',
              gridTemplateColumns: { xs: '1fr', md: 'minmax(0,1.35fr) minmax(0,1fr)' },
              opacity: loading ? 0.6 : 1, transition: 'opacity .2s',
            }}
          >


            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <HeroCard city={city} isFavorite={isFavorite(city)} onToggleFavorite={() => toggleFavorite(city)} current={c} today={{ max: d.temperature_2m_max[0], min: d.temperature_2m_min[0] }} />



              <Box sx={{ display: { xs: 'grid', md: 'none' }, gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
                <StatCard icon={Droplets} label="Humidité" value={c.relative_humidity_2m} unit="%" />
                <StatCard icon={Wind} label="Vent" value={round(c.wind_speed_10m)} unit="km/h" />
              </Box>

              <HourlyCard data={data} />
              <TempChart daily={d} />
            </Box>



            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <Box sx={{ display: { xs: 'none', md: 'grid' }, gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
                <StatCard icon={Droplets} label="Humidité" value={c.relative_humidity_2m} unit="%" />
                <StatCard icon={Wind} label="Vent" value={round(c.wind_speed_10m)} unit="km/h" />
                <StatCard icon={Thermometer} label="Ressenti" value={round(c.apparent_temperature)} unit="°C" color="#F59E0B" />
                <StatCard icon={CloudRain} label="Précipitations" value={c.precipitation} unit="mm" color="#22C55E" />
              </Box>
              <ForecastCard daily={d} />
            </Box>
          </Box>
        )}
      </Box>

      <BottomNav active={nav} onChange={setNav} />
    </Box>
  );
}
