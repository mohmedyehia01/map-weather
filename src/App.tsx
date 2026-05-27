import './App.css';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route, Link } from 'react-router-dom';
import WeatherCity from './WeatherCity';
import OverView from './ComponentOverView/OverView';
import CityCard from './Components/CityCard/CityCard';
import ForecastCard from './Components/ForecastCard/ForecastCard';
import HeaderComponents from './Components/HeaderComponents';
import AppShell from './layout/AppShell';
import { useWeatherDashboard } from './Styles/Hooks/UseWeatherDashboard';
import { getWeatherPresentation } from './Uilogic';
import { BackgroundKey, GeoResult } from './types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import CardContent from '@mui/material/CardContent';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';

const theme = createTheme({
  typography: {
    fontFamily: ['Outfit', 'Space Grotesk', 'system-ui', 'sans-serif'].join(','),
  },
});

function LoadingScreen() {
  return (
    <AppShell backgroundKey="cloud">
      <div className="loading-container">
        <div className="loading-spinner" />
        <p className="loading-text">Loading weather data...</p>
      </div>
    </AppShell>
  );
}

function ErrorScreen({ message }: { message: string }) {
  return (
    <AppShell backgroundKey="cloud">
      <div className="loading-container">
        <Typography variant="h5" sx={{ color: '#ff6b6b' }}>⚠️ {message}</Typography>
      </div>
    </AppShell>
  );
}

function App() {
  const { t } = useTranslation();
  const [showDesc, setShowDesc] = useState<boolean>(false);

  const { weather, loading, error, randomCities, updateDashboard } = useWeatherDashboard();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (showDesc) {
      timer = setTimeout(() => setShowDesc(false), 10000);
    }
    return () => clearTimeout(timer);
  }, [showDesc]);

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;
  if (!weather) return null;

  const presentation = getWeatherPresentation(weather.current, t);
  const { Icon, label, backgroundKey } = presentation;

  return (
    <AppShell backgroundKey={backgroundKey as BackgroundKey}>
      <ThemeProvider theme={theme}>
        <div className="app-content">
          <HeaderComponents onSearch={(cityInput: string | GeoResult) => updateDashboard(cityInput)} />
          <Routes>
            <Route
              path="/"
              element={
                <div className="mainLayout">
                  {/* LEFT */}
                  <div className="leftSection">
                    {/* MAIN CARD */}
                    <Card className="main-card glass-card">
                      <CardContent>
                        <Link to={`/WeatherCity/${weather.cityName}`} target="_blank">
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <Box>
                              <Typography
                                className="city-name-text"
                                variant="h3"
                                fontWeight={800}
                                sx={{ fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem' }, lineHeight: 1.1, letterSpacing: '-0.5px', transition: 'color 0.2s' }}
                              >
                                {t(weather?.cityName) || '—'}
                              </Typography>
                              <Typography
                                variant="h2"
                                fontWeight={900}
                                sx={{ fontSize: { xs: '3rem', sm: '3.5rem', md: '4rem' }, lineHeight: 1, letterSpacing: '-2px', mt: 0.5 }}
                              >
                                {weather.current.temperature ?? '—'}°
                              </Typography>
                            </Box>
                            <Box sx={{ textAlign: 'center' }} className="weather-icon-main">
                              <Icon />
                              <Typography variant="caption" sx={{ opacity: 0.7, display: 'block', mt: 0.5 }}>
                                {weather.current.time}
                              </Typography>
                            </Box>
                          </Box>
                        </Link>

                        <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', my: 1 }} />

                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                          <Chip label={`↓ ${weather.daily[0]?.minTemp ?? '—'}°`} size="small"
                            sx={{ background: 'rgba(96,165,250,0.2)', color: 'white !important', fontWeight: 700, border: '1px solid rgba(96,165,250,0.4)' }} />
                          <Chip label={`↑ ${weather.daily[0]?.maxTemp ?? '—'}°`} size="small"
                            sx={{ background: 'rgba(251,146,60,0.2)', color: 'white !important', fontWeight: 700, border: '1px solid rgba(251,146,60,0.4)' }} />
                          <Chip label={t(label || 'Unknown')} size="small"
                            sx={{ background: 'rgba(255,255,255,0.12)', color: 'white !important', fontWeight: 600, border: '1px solid rgba(255,255,255,0.2)' }} />
                        </Box>

                        <Box sx={{ minHeight: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <AnimatePresence mode="wait">
                            {!showDesc ? (
                              <motion.div key="btn" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                                <Button
                                  variant="outlined"
                                  onClick={() => setShowDesc(true)}
                                  sx={{
                                    color: 'white !important',
                                    borderColor: 'rgba(255,255,255,0.4) !important',
                                    borderRadius: '12px', px: 3, fontSize: '0.85rem', fontWeight: 600,
                                    textTransform: 'none', backdropFilter: 'blur(8px)',
                                    '&:hover': { borderColor: 'white !important', background: 'rgba(255,255,255,0.1) !important' },
                                  }}
                                >
                                  {t('full description')}
                                </Button>
                              </motion.div>
                            ) : (
                              <motion.div key="desc" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ width: '100%' }}>
                                <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 1.5, opacity: 0.85, lineHeight: 1.6 }}>
                                  {t('Today is sunny with a light breeze...')}
                                </Typography>
                                <Box sx={{ width: '100%', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', overflow: 'hidden' }}>
                                  <motion.div
                                    initial={{ width: 0 }} animate={{ width: '100%' }}
                                    transition={{ duration: 10, ease: 'linear' }}
                                    style={{ height: '3px', background: 'linear-gradient(90deg, #60a5fa, #34d399)' }}
                                  />
                                </Box>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </Box>
                      </CardContent>
                    </Card>

                    {/* FORECAST */}
                    <ForecastCard data={weather.today} dailyData={weather.daily} getWeatherPresentation={getWeatherPresentation} />

                    {/* OVERVIEW */}
                    <div className="overview-grid">
                      <OverView title={t('Wind')} value={`${weather.current.windspeed}`} unit={t('km_h')} subtitle={t('light breez')} icon="💨" className="glass-card" />
                      <OverView title={t('Humidity')} value={`${weather.current.humidity ?? 0}%`} subtitle={t('humidity_status')} icon="💧" className="glass-card" />
                      <OverView title={t('UV_Index')} value={weather.daily[0]?.uvValue ?? '—'} subtitle={t('Moderate')} icon="☀️" className="glass-card" />
                    </div>
                  </div>

                  {/* RIGHT: OTHER CITIES */}
                  <div className="otherCity">
                    <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.6) !important', letterSpacing: '2px', fontSize: '0.7rem', fontWeight: 600, px: 1, display: 'block' }}>
                      {t('Other Cities')}
                    </Typography>
                    <AnimatePresence mode="popLayout">
                      {randomCities?.map((city, idx) => (
                        <motion.div
                          key={city.id || city.name}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ delay: idx * 0.07 }}
                        >
                          <CityCard
                            title={t(city.name || 'unknown')}
                            value={`${city.temperature ?? '—'}°`}
                            icon={React.createElement(getWeatherPresentation(city, t).Icon)}
                            time={city.time}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              }
            />
            <Route path="/WeatherCity/:cityName" element={<WeatherCity />} />
            <Route path="/map/:cityName" element={<div style={{ color: 'white', padding: '100px', textAlign: 'center' }}>Map coming soon</div>} />
          </Routes>
        </div>
      </ThemeProvider>
    </AppShell>
  );
}

export default App;
