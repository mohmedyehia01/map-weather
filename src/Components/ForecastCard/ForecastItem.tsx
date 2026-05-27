import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { getWeatherPresentation } from '../../Uilogic';

interface ForecastItemProps {
  label?: string;
  temp?: string;
  weatherCode?: number | null;
}

export default function ForecastItem({
  label = '9:00',
  temp = '26°',
  weatherCode,
}: ForecastItemProps) {
  const { Icon } = getWeatherPresentation({ weatherCode: weatherCode ?? null });

  return (
    <Box
      sx={{
        textAlign: 'center',
        minWidth: 58,
        flexShrink: 0,
        opacity: 0.85,
        transition: 'opacity 0.2s, transform 0.2s',
        '&:hover': { opacity: 1, transform: 'translateY(-3px)' },
        cursor: 'default',
      }}
    >
      <Typography sx={{ color: 'rgba(255,255,255,0.65) !important', fontSize: '0.75rem', fontWeight: 500 }}>
        {label}
      </Typography>
      <Box sx={{ my: 0.8, display: 'flex', justifyContent: 'center' }}>
        <Icon style={{ width: 32, height: 32, filter: 'drop-shadow(0 2px 6px rgba(96,165,250,0.4))' }} />
      </Box>
      <Typography variant="body2" fontWeight={700} sx={{ color: 'white !important', fontSize: '0.9rem' }}>
        {temp}
      </Typography>
    </Box>
  );
}
