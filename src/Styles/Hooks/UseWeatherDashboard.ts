import { useState, useEffect, useCallback } from 'react';
import { getWeatherByCoords } from '../../Api';
import { adapterWeather } from '../../DataAdapter';
import { getRandomCities, getWeatheCountCity } from '../../Uilogic';
import { WeatherData, CityWeather, GeoResult } from '../../types';

interface UseWeatherDashboardReturn {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  citiesWeather: CityWeather[];
  randomCities: CityWeather[];
  updateDashboard: (cityInput: string | GeoResult) => Promise<void>;
}

export function useWeatherDashboard(): UseWeatherDashboardReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [allCitiesData, setAllCitiesData] = useState<CityWeather[]>([]);
  const [randomCities, setRandomCities] = useState<CityWeather[]>([]);

  const updateDashboard = useCallback(async (cityInput: string | GeoResult): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      let latitude: number;
      let longitude: number;
      let cityName: string;

      if (
        typeof cityInput === 'object' &&
        'latitude' in cityInput &&
        cityInput.latitude &&
        cityInput.longitude
      ) {
        latitude = cityInput.latitude;
        longitude = cityInput.longitude;
        cityName = cityInput.name || 'Unknown';
      } else {
        const rawName = String(cityInput || '').trim();
        if (!rawName) return;

        const safeName = encodeURIComponent(rawName);
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${safeName}&count=1&language=en&format=json`
        );
        const geoData = await geoRes.json();

        if (!geoData.results?.length) {
          throw new Error('city not found');
        }

        const location: GeoResult = geoData.results[0];
        latitude = location.latitude;
        longitude = location.longitude;
        cityName = location.name;
      }

      const weatherRes = await getWeatherByCoords(latitude, longitude);
      const finalData = adapterWeather(weatherRes.data, cityName);
      if (finalData) setWeather(finalData);
    } catch (err: any) {
      console.error('Update dashboard error:', err);
      setError(
        err.message === 'city not found'
          ? 'المدينة غير موجودة'
          : 'خطأ في تحميل البيانات'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    async function init(): Promise<void> {
      try {
        const [resCities] = await Promise.all([
          getWeatheCountCity(),
          updateDashboard('Cairo'),
        ]);
        setAllCitiesData(resCities || []);
        setRandomCities(getRandomCities(resCities, 4));
      } catch (err) {
        console.error('Init failed', err);
      }
    }
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (allCitiesData.length > 0) {
      const interval = setInterval(() => {
        setRandomCities(getRandomCities(allCitiesData, 4));
      }, 12000);
      return () => clearInterval(interval);
    }
  }, [allCitiesData]);

  return {
    weather,
    loading,
    error,
    citiesWeather: allCitiesData,
    randomCities,
    updateDashboard,
  };
}
