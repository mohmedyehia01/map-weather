import { useState, useEffect } from 'react';
import { CityWeather } from '../../types';

interface UseWeatherEngineReturn {
  allCitiesData: CityWeather[];
  loading: boolean;
}

export default function useWeatherEngine(): UseWeatherEngineReturn {
  const [allCitiesData] = useState<CityWeather[]>([]);
  const [loading] = useState<boolean>(false);

  useEffect(() => {
    // Cities are loaded via useWeatherDashboard
  }, []);

  return { allCitiesData, loading };
}
