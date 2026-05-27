import React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';

interface ForecastTapsProps {
  value: number;
  onChange: (value: number) => void;
}

export default function ForecastTaps({ value, onChange }: ForecastTapsProps) {
  const { t } = useTranslation();

  return (
    <Box sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={(_e, v: number) => onChange(v)}
        variant="fullWidth"
        sx={{
          minHeight: 36,
          '& .MuiTab-root': {
            minHeight: 36,
            color: 'rgba(255,255,255,0.55) !important',
            fontWeight: 600,
            fontSize: '0.78rem',
            textTransform: 'none',
            letterSpacing: '0.3px',
          },
          '& .Mui-selected': { color: 'white !important' },
          '& .MuiTabs-indicator': {
            background: 'linear-gradient(90deg, #60a5fa, #34d399)',
            height: '2px',
            borderRadius: '2px',
          },
        }}
      >
        <Tab label={t('Today')} />
        <Tab label={t('Week')} />
        <Tab label={t('Month')} />
      </Tabs>
    </Box>
  );
}
