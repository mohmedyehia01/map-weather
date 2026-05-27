import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { DailyWeather } from '../../types';

interface WeeklyForecastProps {
  dailyData: DailyWeather[];
}

export default function WeeklyForecast({ dailyData = [] }: WeeklyForecastProps) {
  if (!dailyData.length) {
    return (
      <Box sx={{ opacity: 0.5, p: 2, textAlign: 'center', color: 'white', fontSize: '0.85rem' }}>
        No weekly data
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {dailyData.slice(0, 7).map((day, i) => {
        const dayLabel =
          i === 0
            ? 'Today'
            : new Date(day.day).toLocaleDateString('en-US', { weekday: 'short' });

        return (
          <Box
            key={day.day}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 1.5,
              py: 0.8,
              borderRadius: '10px',
              background: i === 0 ? 'rgba(96,165,250,0.15)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${i === 0 ? 'rgba(96,165,250,0.3)' : 'rgba(255,255,255,0.08)'}`,
            }}
          >
            <Typography
              sx={{
                color: 'white !important',
                fontWeight: i === 0 ? 700 : 500,
                fontSize: '0.82rem',
                minWidth: '40px',
              }}
            >
              {dayLabel}
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <Typography sx={{ color: 'rgba(255,255,255,0.6) !important', fontSize: '0.8rem' }}>
                ↓{day.minTemp ?? '—'}°
              </Typography>
              <Typography sx={{ color: 'white !important', fontWeight: 700, fontSize: '0.85rem' }}>
                ↑{day.maxTemp ?? '—'}°
              </Typography>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
