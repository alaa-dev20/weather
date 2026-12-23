# 🌤️ Weather App — React

Une application météo moderne et responsive développée avec **React**, **Material UI** et l'API **Open-Meteo**.

Elle permet de rechercher des villes, consulter les conditions météorologiques actuelles, visualiser les prévisions et explorer l'évolution de la météo à travers des graphiques.

## Aperçu du projet


[Voir la capture dans le portfolio](https://www.alaaelfaresse.tech/#project-weather-app)

## Fonctionnalités

- 🌍 Recherche de villes grâce à l'API Geocoding d'Open-Meteo.
- 🌡️ Affichage des informations météorologiques.
- 📅 Consultation des prévisions météo.
- 📊 Visualisation des données avec Recharts.
- 🖼️ Intégration d'images pour enrichir l'interface.
- 🌙 Mode Dark / Light.
- 📱 Interface responsive adaptée aux ordinateurs, tablettes et smartphones.
- 🧭 Navigation adaptative : Sidebar sur desktop et Bottom Navigation sur mobile.

## Technologies utilisées

### Frontend
- React
- JavaScript
- Material UI (MUI)
- Recharts
- Lucide React

## Concepts et hooks React
- `useState` : gestion des états de l'application.
- `useEffect` : gestion des effets secondaires et des appels API.
- `useContext` : partage global du thème et des données.
- Custom Hooks (`useWeather`) : centralisation et réutilisation de la logique météo.
- Context API : gestion et partage des données entre les composants.

## API
- [Open-Meteo](https://open-meteo.com/en/docs) — Weather Forecast API.
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api).

Aucune clé API n'est nécessaire.

## Structure du projet

```text
src/
├── components/
├── context/
│   └── ThemeContext.jsx
├── hooks/
│   └── useWeather.js
├── pages/
├── assets/
├── App.jsx
└── main.jsx
```

## Installation et lancement

### 1. Cloner le repository

```bash
git clone https://github.com/alaa-dev20/weather.git
```

### 2. Accéder au projet

```bash
cd weather
```

### 3. Installer les dépendances

```bash
npm ci
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible sur :

`http://localhost:5173`

### 5. Créer une version de production

```bash
npm run build
```

## Objectifs pédagogiques

Ce projet m'a permis de mettre en pratique mes connaissances en React et d'approfondir :

- La gestion des états avec React Hooks.
- La création de Custom Hooks.
- La gestion globale des données avec Context API.
- La consommation d'API REST avec JavaScript.
- L'organisation et la réutilisation des composants.
- La création d'interfaces responsive avec Material UI.
- La visualisation de données avec des graphiques.

## Auteur

**Alaa El Faresse**

- GitHub : https://github.com/alaa-dev20

---

⭐ N'hésitez pas à explorer le projet et à partager vos retours !
