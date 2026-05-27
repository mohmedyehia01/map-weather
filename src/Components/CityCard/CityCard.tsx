import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import './ModelCity.css';

interface CityCardProps {
  title: string;
  value: string;
  icon?: React.ReactNode;
  time?: string | null;
}

export default function CityCard({ title, value, icon, time }: CityCardProps) {
  return (
    <Card className="city-card glass-card">
      <CardContent className="card-content">
        <Box className="city-info">
          <Typography className="city-title">{title}</Typography>
          <Typography className="city-value">{value}</Typography>
          {time && (
            <Typography sx={{ fontSize: '0.72rem', opacity: 0.6, color: 'white !important' }}>
              {time}
            </Typography>
          )}
        </Box>
        {icon && <div className="city-icon-wrapper">{icon}</div>}
      </CardContent>
    </Card>
  );
}
