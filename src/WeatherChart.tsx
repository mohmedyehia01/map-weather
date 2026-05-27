import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';

interface ChartDataPoint {
  name: string;
  max: number;
  min: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ color: string; name: string; value: number }>;
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(10,20,50,0.9)',
        border: '1px solid rgba(96,165,250,0.3)',
        borderRadius: '10px',
        padding: '8px 12px',
        color: 'white',
        fontSize: '0.8rem',
      }}>
        <p style={{ margin: 0, fontWeight: 700 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ margin: '2px 0', color: p.color }}>
            {p.name}: {p.value}°
          </p>
        ))}
      </div>
    );
  }
  return null;
};

interface WeatherChartProps {
  data?: ChartDataPoint[];
}

export default function WeatherChart({ data = [] }: WeatherChartProps) {
  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height={180}>
      <AreaChart data={data} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
        <defs>
          <linearGradient id="maxGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#fb923c" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#fb923c" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="minGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#60a5fa" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
        <XAxis dataKey="name" tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'rgba(255,255,255,0.55)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}°`} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="max" name="Max" stroke="#fb923c" strokeWidth={2} fill="url(#maxGrad)" dot={{ r: 3, fill: '#fb923c', strokeWidth: 0 }} />
        <Area type="monotone" dataKey="min" name="Min" stroke="#60a5fa" strokeWidth={2} fill="url(#minGrad)" dot={{ r: 3, fill: '#60a5fa', strokeWidth: 0 }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
