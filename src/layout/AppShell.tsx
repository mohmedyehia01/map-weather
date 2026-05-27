import React from 'react';
import { BackgroundKey } from '../types';

const bgMap: Record<BackgroundKey, string> = {
  cold:    '/images/cold.jpg',
  mild:    '/images/clear.jpg',
  hot:     '/images/hot.jpg',
  rain:    '/images/rain.jpg',
  thunder: '/images/thunder.jpg',
  night:   '/images/cloud.jpg',
  cloud:   '/images/cloud.jpg',
  clear:   '/images/clear.jpg',
  foggy:   '/images/cloud.jpg',
  warm:    '/images/warm.jpg',
  default: '/images/clear.jpg',
};

interface AppShellProps {
  backgroundKey?: BackgroundKey;
  children: React.ReactNode;
}

export default function AppShell({ backgroundKey = 'mild', children }: AppShellProps) {
  const bgPath = bgMap[backgroundKey] || bgMap.default;

  return (
    <div
      className="app-shell"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}${bgPath})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        transition: 'background-image 0.8s ease-in-out',
      }}
    >
      <div className="app-content">{children}</div>
    </div>
  );
}
