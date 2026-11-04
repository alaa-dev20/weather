import { useCallback, useEffect, useState } from 'react';

const KEY = 'favorite-cities';
const sameCity = (a, b) => a.latitude === b.latitude && a.longitude === b.longitude;

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  });

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(favorites)); } catch {  }
  }, [favorites]);

  const isFavorite = useCallback((city) => favorites.some((f) => sameCity(f, city)), [favorites]);
  const toggleFavorite = useCallback((city) => {
    setFavorites((list) => (list.some((f) => sameCity(f, city)) ? list.filter((f) => !sameCity(f, city)) : [...list, city]));
  }, []);
  const clearFavorites = useCallback(() => setFavorites([]), []);

  return { favorites, isFavorite, toggleFavorite, clearFavorites };
}
