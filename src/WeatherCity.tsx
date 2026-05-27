import React, { useEffect } from 'react';
import './App.css';
import { useWeatherDashboard } from './Styles/Hooks/UseWeatherDashboard';
import { getWeatherPresentation, getUvMeta } from './Uilogic';
import WeatherChart from './WeatherChart';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useParams, useNavigate } from 'react-router-dom';
import AppShell from './layout/AppShell';
import { useTranslation } from 'react-i18next';
import { BackgroundKey } from './types';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const theme = createTheme({
  typography: {
    fontFamily: ['Outfit', 'Space Grotesk', 'system-ui', 'sans-serif'].join(','),
  },
});

interface StatCardProps {
  emoji: string;
  title: string;
  value?: string;
  subtitle?: string;
  children?: React.ReactNode;
}

function StatCard({ emoji, title, value, subtitle, children }: StatCardProps) {
  return (
    <Card className="glass-card" sx={{ height: '100%', borderRadius: '20px !important' }}>
      <CardContent sx={{ textAlign: 'center', p: '20px !important' }}>
        <Typography sx={{ fontSize: '2rem', mb: 0.5 }}>{emoji}</Typography>
        <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.6) !important', letterSpacing: '1.5px', fontSize: '0.65rem' }}>
          {title}
        </Typography>
        {value && (
          <Typography variant="h4" fontWeight={800} sx={{ my: 0.5, fontSize: { xs: '1.6rem', sm: '2rem' } }}>
            {value}
          </Typography>
        )}
        {subtitle && (
          <Typography variant="caption" sx={{ opacity: 0.65, display: 'block' }}>
            {subtitle}
          </Typography>
        )}
        {children}
      </CardContent>
    </Card>
  );
}

export default function WeatherCity() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { cityName } = useParams<{ cityName: string }>();
  const { weather, loading, error, updateDashboard } = useWeatherDashboard();

  const uvValue = weather?.daily?.[0]?.uvValue;
  const uvMeta = getUvMeta(uvValue);

  useEffect(() => {
    if (cityName && weather?.cityName !== cityName) {
      updateDashboard(cityName);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityName]);

  if (loading) {
    return (
      <AppShell backgroundKey="cloud">
        <div className="loading-container">
          <div className="loading-spinner" />
          <p className="loading-text">Loading {cityName}...</p>
        </div>
      </AppShell>
    );
  }

  if (error || !weather) {
    return (
      <AppShell backgroundKey="rain">
        <div className="loading-container">
          <Typography variant="h5" sx={{ color: '#ff6b6b' }}>
            ⚠️ {error || `Error loading ${cityName}`}
          </Typography>
          <Button onClick={() => navigate('/')} sx={{ color: 'white', mt: 2 }}>
            ← Back to Home
          </Button>
        </div>
      </AppShell>
    );
  }

  const presentation = getWeatherPresentation(weather.current);
  const { Icon } = presentation;

  return (
    <AppShell backgroundKey={presentation.backgroundKey as BackgroundKey}>
      <ThemeProvider theme={theme}>
        <Box sx={{ p: { xs: 2, sm: 3 }, maxWidth: 1200, mx: 'auto' }}>
          {/* Back + City Title */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <IconButton
              onClick={() => navigate('/')}
              sx={{
                color: 'white',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                '&:hover': { background: 'rgba(255,255,255,0.2)' },
              }}
            >
              <ArrowBackIcon />
            </IconButton>
            <Box>
              <Typography variant="h4" fontWeight={800} sx={{ color: 'white', lineHeight: 1, fontSize: { xs: '1.6rem', sm: '2rem' } }}>
                {t(weather.cityName)}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                {presentation.label}
              </Typography>
            </Box>
            <Box sx={{ ml: 'auto' }}>
              <Icon style={{ width: 56, height: 56, filter: 'drop-shadow(0 4px 12px rgba(96,165,250,0.4))' }} />
            </Box>
          </Box>

          <Grid container spacing={2}>
            {/* MAIN TEMP */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card className="glass-card" sx={{ borderRadius: '20px !important', height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', p: '28px !important' }}>
                  <Typography sx={{ fontSize: { xs: '5rem', sm: '6rem' }, fontWeight: 900, lineHeight: 1, letterSpacing: '-4px' }}>
                    {weather.current.temperature}°
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.7) !important', fontWeight: 500, mb: 2 }}>
                    {t('Current Temperature')}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Chip label={`↓ ${weather.daily[0]?.minTemp ?? '—'}°`} size="small"
                      sx={{ background: 'rgba(96,165,250,0.2)', color: 'white !important', border: '1px solid rgba(96,165,250,0.4)', fontWeight: 700 }} />
                    <Chip label={`↑ ${weather.daily[0]?.maxTemp ?? '—'}°`} size="small"
                      sx={{ background: 'rgba(251,146,60,0.2)', color: 'white !important', border: '1px solid rgba(251,146,60,0.4)', fontWeight: 700 }} />
                  </Box>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
                  <Button variant="outlined" size="small"
                    sx={{ borderRadius: '10px', color: 'white !important', borderColor: 'rgba(255,255,255,0.3) !important', textTransform: 'none', fontWeight: 600 }}>
                    Hourly Forecast
                  </Button>
                  <Button variant="outlined" size="small"
                    sx={{ borderRadius: '10px', color: 'white !important', borderColor: 'rgba(255,255,255,0.3) !important', textTransform: 'none', fontWeight: 600 }}>
                    Details
                  </Button>
                </CardActions>
              </Card>
            </Grid>

            {/* UV INDEX */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card className="glass-card" sx={{ borderRadius: '20px !important', height: '100%' }}>
                <CardContent sx={{ textAlign: 'center', p: '20px !important' }}>
                  <Typography sx={{ fontSize: '2rem', mb: 0.5 }}>☀️</Typography>
                  <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.6) !important', letterSpacing: '1.5px', fontSize: '0.65rem' }}>
                    {t('UV_Index')}
                  </Typography>
                  <Typography variant="h3" fontWeight={900} sx={{ my: 1, fontSize: { xs: '2.5rem', sm: '3rem' } }}>
                    {uvValue ?? '—'}
                  </Typography>
                  <Chip label={uvMeta.label} size="small"
                    sx={{ fontWeight: 700, color: 'white !important', background: uvMeta.color }} />
                  <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 1.5 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7) !important', lineHeight: 1.6, fontSize: '0.82rem' }}>
                    {(uvValue ?? 0) > 5
                      ? t("UV levels are high. It's recommended to seek shade and avoid direct sunlight.")
                      : t("UV levels are safe. Great time to enjoy the outdoors.")}
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', pb: 2, gap: 1 }}>
                  <Button size="small" sx={{ color: 'rgba(255,255,255,0.7) !important', textTransform: 'none', fontWeight: 600, fontSize: '0.78rem' }}>Set Alert</Button>
                  <Button size="small" sx={{ color: 'rgba(255,255,255,0.7) !important', textTransform: 'none', fontWeight: 600, fontSize: '0.78rem' }}>Sun Forecast</Button>
                </CardActions>
              </Card>
            </Grid>

            {/* CHART */}
            <Grid size={{ xs: 12, sm: 12, md: 4 }}>
              <Card className="glass-card" sx={{ borderRadius: '20px !important', height: '100%' }}>
                <CardContent sx={{ p: '20px !important' }}>
                  <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.6) !important', letterSpacing: '1.5px', fontSize: '0.65rem', display: 'block', mb: 1 }}>
                    7-Day Temperature
                  </Typography>
                  <WeatherChart
                    data={weather?.daily?.map((day) => ({
                      name: new Date(day.day).toLocaleDateString('en-US', { weekday: 'short' }),
                      max: Math.round(day.maxTemp ?? 0),
                      min: Math.round(day.minTemp ?? 0),
                    })) || []}
                  />
                </CardContent>
              </Card>
            </Grid>

            {/* HUMIDITY */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <StatCard emoji="💧" title={t('Humidity')} value={`${weather.current.humidity}%`} subtitle="Relative Humidity">
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65) !important', mt: 1, fontSize: '0.8rem', lineHeight: 1.6 }}>
                  {weather.current.humidity > 70
                    ? 'High humidity — may feel uncomfortable outdoors.'
                    : 'Comfortable humidity levels for outdoor activities.'}
                </Typography>
              </StatCard>
            </Grid>

            {/* VISIBILITY */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <StatCard emoji="👁️" title="Visibility" value={`${weather.current.visibility || 10} km`} subtitle="Clear View">
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65) !important', mt: 1, fontSize: '0.8rem', lineHeight: 1.6 }}>
                  Visibility is excellent — safe for travel and outdoor activities.
                </Typography>
              </StatCard>
            </Grid>

            {/* WIND */}
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card className="glass-card" sx={{ borderRadius: '20px !important' }}>
                <CardContent sx={{ textAlign: 'center', p: '20px !important' }}>
                  <Typography sx={{ fontSize: '2rem', mb: 0.5 }}>💨</Typography>
                  <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.6) !important', letterSpacing: '1.5px', fontSize: '0.65rem' }}>
                    {t('Wind')}
                  </Typography>
                  <Typography variant="h4" fontWeight={800} sx={{ my: 0.5, fontSize: { xs: '1.6rem', sm: '2rem' } }}>
                    {weather.current.windspeed}
                    <Typography component="span" variant="caption" sx={{ ml: '4px', opacity: 0.7, fontSize: '0.75rem' }}>
                      {t('km_h')}
                    </Typography>
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.65, display: 'block' }}>{t('light breez')}</Typography>
                  <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 1.5 }} />
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65) !important', fontSize: '0.8rem', lineHeight: 1.6 }}>
                    Wind speeds are moderate. Pleasant for outdoor activities.
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', pb: 2, gap: 1 }}>
                  <Button size="small" onClick={() => navigate(`/map/${cityName}`)}
                    sx={{ color: 'rgba(255,255,255,0.7) !important', textTransform: 'none', fontWeight: 600, fontSize: '0.78rem' }}>
                    View Map
                  </Button>
                  <Button size="small" sx={{ color: 'rgba(255,255,255,0.7) !important', textTransform: 'none', fontWeight: 600, fontSize: '0.78rem' }}>
                    Details
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </ThemeProvider>
    </AppShell>
  );
}
