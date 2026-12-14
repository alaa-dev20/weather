import { useState } from 'react';
import { Alert, Box, Button, Card, IconButton, List, ListItemButton, ListItemText, Switch, Typography } from '@mui/material';
import { Bell, Trash2 } from 'lucide-react';
import CitySearch from './CitySearch';
import { useThemeMode } from '../context/ThemeContext';

export function SearchView({ onSelectCity }) {
  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>Rechercher une ville</Typography>
      <CitySearch autoFocus onSelectCity={onSelectCity} />
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Tapez au moins 2 lettres puis choisissez une ville dans la liste.
      </Typography>
    </Card>
  );
}

export function SavedView({ favorites, onSelectCity, onRemove }) {
  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>Villes favorites</Typography>
      {favorites.length === 0 ? (
        <Typography color="text.secondary">
          Aucune ville enregistrée. Cliquez sur l'étoile de la carte principale pour en ajouter.
        </Typography>
      ) : (
        <List disablePadding>
          {favorites.map((c) => (
            <ListItemButton
              key={`${c.latitude},${c.longitude}`}
              onClick={() => onSelectCity(c)}
              sx={{ borderRadius: 3, mb: 1, bgcolor: (t) => t.palette.custom.tile }}
            >
              <ListItemText primary={c.name} secondary={c.country} />
              <IconButton
                aria-label={`Supprimer ${c.name}`}
                onClick={(e) => { e.stopPropagation(); onRemove(c); }}
              >
                <Trash2 size={18} />
              </IconButton>
            </ListItemButton>
          ))}
        </List>
      )}
    </Card>
  );
}

export function SettingsView({ onClearFavorites, hasFavorites, alertsEnabled, onEnableAlerts, onDisableAlerts, weatherAlerts = [] }) {
  const { mode, toggle } = useThemeMode();
  const [notificationError, setNotificationError] = useState('');
  const handleAlertsChange = async (_, checked) => {
    setNotificationError('');
    if (!checked) { onDisableAlerts(); return; }
    const result = await onEnableAlerts();
    if (result.error) setNotificationError(result.error);
  };
  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>Réglages</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
        <Typography>Mode sombre</Typography>
        <Switch checked={mode === 'dark'} onChange={toggle} />
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Bell size={18} /><Typography>Alertes météo du navigateur</Typography></Box>
        <Switch checked={alertsEnabled} onChange={handleAlertsChange} />
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        Alertes en cas de vent fort, de forte chaleur, d’orage ou de pluie probable. Elles sont vérifiées quand l’application est ouverte.
      </Typography>
      {notificationError && <Alert severity="info" sx={{ mb: 1 }}>{notificationError}</Alert>}
      {weatherAlerts.map((alert) => <Alert severity="warning" key={alert.id} sx={{ mb: 1 }}><strong>{alert.title} :</strong> {alert.body}</Alert>)}
      <Button variant="outlined" color="error" disabled={!hasFavorites} onClick={onClearFavorites} sx={{ mt: 1 }}>
        Vider les favoris
      </Button>
    </Card>
  );
}
