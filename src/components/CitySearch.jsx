import { useEffect, useState } from 'react';
import { Autocomplete, InputAdornment, TextField } from '@mui/material';
import { Search } from 'lucide-react';
import { searchCities } from '../hooks/useWeather';

export default function CitySearch({ onSelectCity, autoFocus = false, sx }) {
  const [input, setInput] = useState('');
  const [options, setOptions] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const t = setTimeout(() => {
      searchCities(input, controller.signal).then(setOptions).catch(() => {});
    }, 300);
    return () => { clearTimeout(t); controller.abort(); };
  }, [input]);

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
          placeholder="Rechercher une ville....."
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
