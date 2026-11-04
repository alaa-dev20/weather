import {
  Sun, Moon, CloudSun, Cloud, CloudFog, CloudDrizzle, CloudRain,
  CloudSnow, CloudLightning, CloudMoon,
} from 'lucide-react';

// WMO weather codes (Open-Meteo) -> label FR + icône
export function describeWeather(code, isDay = true) {
  if (code === 0) return { label: 'Ensoleillé', Icon: isDay ? Sun : Moon, color: '#F59E0B' };
  if (code === 1 || code === 2) return { label: 'Partiellement nuageux', Icon: isDay ? CloudSun : CloudMoon, color: '#38BDF8' };
  if (code === 3) return { label: 'Nuageux', Icon: Cloud, color: '#94A3B8' };
  if (code === 45 || code === 48) return { label: 'Brouillard', Icon: CloudFog, color: '#94A3B8' };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: 'Bruine', Icon: CloudDrizzle, color: '#60A5FA' };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: code === 61 || code === 80 ? 'Pluie légère' : 'Pluie', Icon: CloudRain, color: '#3B82F6' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Neige', Icon: CloudSnow, color: '#BAE6FD' };
  if ([95, 96, 99].includes(code)) return { label: 'Orage', Icon: CloudLightning, color: '#A78BFA' };
  return { label: 'Inconnu', Icon: Cloud, color: '#94A3B8' };
}

export const round = (n) => Math.round(n);

const DAYS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const DAYS_LONG = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

// "2026-11-04" -> index du jour de la semaine (sans décalage de fuseau)
function dayIndex(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
export const shortDay = (dateStr) => DAYS[dayIndex(dateStr)];
export const longDay = (dateStr, i) =>
  i === 0 ? "Aujourd'hui" : i === 1 ? 'Demain' : DAYS_LONG[dayIndex(dateStr)];
