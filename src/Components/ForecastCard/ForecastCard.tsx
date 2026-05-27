import React, { useState } from 'react';
import ForecastItem from './ForecastItem';
import ForecastTaps from './ForecastTaps';
import WeeklyForecast from './WeeklyForecast';
import './ForcastCard.css';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { HourlyForecast, DailyWeather, WeatherPresentation, CurrentWeather } from '../../types';

interface ForecastCardProps {
  data?: HourlyForecast[];
  dailyData?: DailyWeather[];
  getWeatherPresentation?: (
    current: Partial<CurrentWeather> | null,
    t?: (key: string) => string
  ) => WeatherPresentation;
}

export default function ForecastCard({
  data = [],
  dailyData = [],
}: ForecastCardProps) {
  const [tab, setTab] = useState<number>(0);

  return (
    <Card className="secondary-card glass-card forecast-card" sx={{ borderRadius: '20px !important' }}>
      <CardContent sx={{ p: '14px !important' }}>
        <ForecastTaps value={tab} onChange={setTab} />
        <Box sx={{ mt: 1.5, minHeight: 120 }}>
          {tab === 0 && (
            <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: 1 }}>
              {data.length > 0 ? (
                data.map((item) => (
                  <ForecastItem
                    key={item.time}
                    label={item.hour}
                    temp={item.temperature != null ? `${Math.round(item.temperature)}°` : '-'}
                    weatherCode={item.weatherCode}
                  />
                ))
              ) : (
                <Box sx={{ opacity: 0.5, p: 2, width: '100%', textAlign: 'center', color: 'white', fontSize: '0.85rem' }}>
                  No hourly data
                </Box>
              )}
            </Stack>
          )}
          {tab === 1 && <WeeklyForecast dailyData={dailyData} />}
          {tab === 2 && (
            <Box sx={{ opacity: 0.5, p: 2, textAlign: 'center' }}>
              <Typography sx={{ color: 'white !important', fontSize: '0.85rem' }}>
                Monthly view coming soon
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
