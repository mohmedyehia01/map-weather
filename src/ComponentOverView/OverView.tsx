import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

interface OverViewProps {
  title: string;
  value?: string | number;
  unit?: string;
  subtitle?: string;
  icon?: string;
  className?: string;
}

export default function OverView({
  title,
  value,
  unit,
  subtitle,
  icon,
  className = '',
}: OverViewProps) {
  return (
    <Card className={`glass-card ${className}`}>
      <CardContent sx={{ textAlign: 'center', py: 1.5, px: 1.5 }}>
        {icon && (
          <Typography sx={{ fontSize: '1.4rem', lineHeight: 1, mb: 0.5 }}>
            {icon}
          </Typography>
        )}
        <Typography
          variant="caption"
          sx={{
            fontWeight: 700,
            letterSpacing: '1.5px',
            opacity: 0.7,
            fontSize: '0.6rem',
            display: 'block',
            textTransform: 'uppercase',
          }}
        >
          {title}
        </Typography>
        {value !== undefined && (
          <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '2px' }}>
            <Typography
              variant="h5"
              fontWeight={800}
              sx={{ fontSize: { xs: '1.2rem', sm: '1.4rem' }, lineHeight: 1.2 }}
            >
              {value}
            </Typography>
            {unit && (
              <Typography variant="caption" sx={{ opacity: 0.7, fontSize: '0.65rem' }}>
                {unit}
              </Typography>
            )}
          </Box>
        )}
        {subtitle && (
          <Typography
            variant="caption"
            sx={{ opacity: 0.65, fontSize: '0.65rem', display: 'block', mt: 0.3 }}
          >
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
