import { useEffect, useState } from 'react';
import { Autocomplete, InputAdornment, TextField } from '@mui/material';
import { Search } from 'lucide-react';
import { searchCities } from '../hooks/useWeather';

export default function CitySearch({ onSelectCity, autoFocus = false, sx }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const query = input.trim();
  const options = result?.query === query ? result.options : [];
  const error = result?.query === query && result.error;

  useEffect(() => {
    if (query.length < 2) return;
    const controller = new AbortController();
    const t = setTimeout(() => {
      searchCities(query, controller.signal)
        .then((options) => {
          if (!controller.signal.aborted) setResult({ query, options });
        })
        .catch(() => {
          if (!controller.signal.aborted) setResult({ query, options: [], error: true });
        });
    }, 300);
    return () => { clearTimeout(t); controller.abort(); };
  }, [query]);

  return (
    <Autocomplete
      sx={sx}
      freeSolo
      options={options}
      filterOptions={(x) => x}
      getOptionLabel={(o) => (typeof o === 'string' ? o : `${o.name}, ${o.country}`)}
      isOptionEqualToValue={(a, b) => a.latitude === b.latitude && a.longitude === b.longitude}
      onInputChange={(_, v) => setInput(v)}
      onChange={(_, v) => { if (v && typeof v !== 'string') onSelectCity(v); }}
      renderInput={(params) => (
        <TextField
          {...params}
          autoFocus={autoFocus}
          size="small"
          placeholder="Rechercher une ville"
          error={Boolean(error)}
          helperText={error ? 'Recherche indisponible. Réessayez dans un instant.' : undefined}
          slotProps={{
            input: {
              ...params.InputProps,
              startAdornment: (<InputAdornment position="start"><Search size={18} /></InputAdornment>),
            },
          }}
        />
      )}
    />
  );
}
