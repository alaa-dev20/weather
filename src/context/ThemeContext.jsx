import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from '@mui/material';

const ThemeModeContext = createContext({ mode: 'dark', toggle: () => {} });
export const useThemeMode = () => useContext(ThemeModeContext);

// Couleurs du design (slide 7)
const PALETTE = {
  dark: { bg: '#0B1220', card: '#142238', accent: '#38BDF8', text: '#FFFFFF', muted: '#94A3B8', tile: '#0F1B2E' },
  light: { bg: '#F5F8FC', card: '#FFFFFF', accent: '#2563EB', text: '#14233F', muted: '#64748B', tile: '#F1F5FB' },
};

export function AppThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try { return localStorage.getItem('theme') || 'dark'; } catch { return 'dark'; }
  });
  useEffect(() => { try { localStorage.setItem('theme', mode); } catch { } }, [mode]);

  const theme = useMemo(() => {
    const p = PALETTE[mode];
    return createTheme({
      palette: {
        mode,
        primary: { main: p.accent },
        background: { default: p.bg, paper: p.card },
        text: { primary: p.text, secondary: p.muted },
        custom: { tile: p.tile },
      },
      shape: { borderRadius: 16 },
      typography: { fontFamily: '"Inter", system-ui, sans-serif' },
      components: {
        MuiCard: {
          styleOverrides: {
            root: {
              backgroundImage: 'none',
              border: `1px solid ${mode === 'dark' ? 'rgba(148,163,184,0.12)' : 'rgba(20,35,63,0.06)'}`,
              boxShadow: mode === 'dark' ? 'none' : '0 4px 16px rgba(20,35,63,0.08)',
            },
          },
        },
      },
    });
  }, [mode]);

  const value = useMemo(() => ({ mode, toggle: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')) }), [mode]);

  return (
    <ThemeModeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeModeContext.Provider>
  );
}
