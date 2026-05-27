import { ReactComponent as Cloud } from './assets/weatherIcon/cloud/wi-cloud.svg';
import { ReactComponent as Fog } from './assets/weatherIcon/fog/wi-day-fog.svg';
import { ReactComponent as Rain } from './assets/weatherIcon/rain/wi-day-rain.svg';
import { ReactComponent as Snow } from './assets/weatherIcon/snow/wi-day-snow.svg';
import { ReactComponent as Sunny } from './assets/weatherIcon/sunny/wi-day-sunny.svg';
import { ReactComponent as Thunder } from './assets/weatherIcon/thunder/wi-day-thunderstorm.svg';
import { ReactComponent as Unknown } from './assets/weatherIcon/unknown/wi-thermometer.svg';

import { v4 as uuidv4 } from 'uuid';
import { adapterCitiesWeather } from './Components/CityCard/CitiesAdapter';
import { getWeatherByCoords } from './Api';
import {
  CityMeta, CityWeather, WeatherPresentation, UvMeta,
  BackgroundKey, WeatherGroup, CurrentWeather,
} from './types';
import React from 'react';

// ========================= Types =========================
interface WeatherRule {
  match: (code: number) => boolean;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  key: string;
}

// ========================= Rules =========================
const WEATHER_RULES: WeatherRule[] = [
  { match: (code) => code === 0,                              Icon: Sunny,   label: 'sunny',        key: 'clear' },
  { match: (code) => code >= 1 && code <= 3,                  Icon: Cloud,   label: 'cloudy',       key: 'cloudy' },
  { match: (code) => code === 45 || code === 48,              Icon: Fog,     label: 'fog',          key: 'fog' },
  { match: (code) => code >= 51 && code <= 67,                Icon: Rain,    label: 'rain',         key: 'rain' },
  { match: (code) => [71,73,75,77,85,86].includes(code),      Icon: Snow,    label: 'snow',         key: 'snow' },
  { match: (code) => code >= 80 && code <= 82,                Icon: Rain,    label: 'rain-shower',  key: 'rain-shower' },
  { match: (code) => [95,96,99].includes(code),               Icon: Thunder, label: 'thunder',      key: 'thunder' },
];

// ========================= Helpers =========================
function getTempBackgroundKey(temp: number | null): BackgroundKey {
  if (temp == null) return 'mild';
  if (temp <= 10) return 'cold';
  if (temp < 26) return 'mild';
  return 'hot';
}

function getWeatherGroup(weatherCode: number | null): WeatherGroup {
  if (weatherCode == null) return 'unknown';
  if (weatherCode === 0) return 'clear';
  if (weatherCode <= 3) return 'cloudy';
  if ([45, 48].includes(weatherCode)) return 'fog';
  if (weatherCode >= 51 && weatherCode <= 67) return 'rain';
  if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) return 'snow';
  if (weatherCode >= 80 && weatherCode <= 82) return 'rain-shower';
  if ([95, 96, 99].includes(weatherCode)) return 'thunder';
  return 'unknown';
}

function getBackgroundKey(current: Partial<CurrentWeather> | null): BackgroundKey {
  if (!current) return 'cloud';
  const { weatherCode, temperature, isDay } = current;
  if (isDay === 0) return 'night';
  const group = getWeatherGroup(weatherCode ?? null);
  if (group === 'thunder') return 'thunder';
  if (group === 'rain' || group === 'rain-shower') return 'rain';
  if (group === 'snow') return 'cold';
  if (group === 'fog' || group === 'cloudy') return 'cloud';
  if (group === 'clear') return (temperature ?? 0) >= 26 ? 'hot' : 'clear';
  return getTempBackgroundKey(temperature ?? null);
}

function getUvMeta(uv: number | null | undefined): UvMeta {
  if (uv == null) return { label: 'Unknown', color: 'var(--uv-low)' };
  if (uv <= 2)  return { label: 'Low',       color: 'var(--uv-low)' };
  if (uv <= 5)  return { label: 'Moderate',  color: 'var(--uv-moderate)' };
  if (uv <= 7)  return { label: 'High',      color: 'var(--uv-high)' };
  if (uv <= 10) return { label: 'Very High', color: 'var(--uv-very-high)' };
  return { label: 'Extreme', color: 'var(--uv-extreme)' };
}

// ========================= Cities =========================
export const allCities: CityMeta[] = [
  { name: 'Cairo',        lat: 30.0444,   lon: 31.2357,    id: uuidv4() },
  { name: 'Alex',         lat: 31.2001,   lon: 29.9187,    id: uuidv4() },
  { name: 'Aswan',        lat: 24.0889,   lon: 32.8998,    id: uuidv4() },
  { name: 'Saudi Arabia', lat: 24.774265, lon: 46.738586,  id: uuidv4() },
  { name: 'Dubai',        lat: 25.276987, lon: 55.296249,  id: uuidv4() },
  { name: 'Lebanon',      lat: 33.88863,  lon: 35.49548,   id: uuidv4() },
  { name: 'Moscow',       lat: 55.751244, lon: 37.618423,  id: uuidv4() },
  { name: 'Seoul',        lat: 37.5326,   lon: 127.024612, id: uuidv4() },
  { name: 'Bangkok',      lat: 13.736717, lon: 100.523186, id: uuidv4() },
  { name: 'Muscat',       lat: 23.589682, lon: 58.373386,  id: uuidv4() },
  { name: 'Kuwait City',  lat: 29.378586, lon: 47.990341,  id: uuidv4() },
  { name: 'Tehran',       lat: 35.715298, lon: 51.404343,  id: uuidv4() },
  { name: 'Amman',        lat: 31.963158, lon: 35.930359,  id: uuidv4() },
  { name: 'Amsterdam',    lat: 52.377956, lon: 4.89707,    id: uuidv4() },
  { name: 'Baghdad',      lat: 33.312805, lon: 44.361488,  id: uuidv4() },
  { name: 'Damascus',     lat: 33.510414, lon: 36.278336,  id: uuidv4() },
  { name: 'Rome',         lat: 41.902782, lon: 12.496366,  id: uuidv4() },
  { name: 'Delhi',        lat: 28.679079, lon: 77.06971,   id: uuidv4() },
  { name: 'London',       lat: 51.509865, lon: -0.118092,  id: uuidv4() },
  { name: 'Canada',       lat: 56.130367, lon: -106.346771,id: uuidv4() },
];

// ========================= Fetch Cities =========================
export async function getWeatheCountCity(): Promise<CityWeather[]> {
  const results: CityWeather[] = [];
  const BATCH_SIZE = 5;
  const batches: CityMeta[][] = [];

  for (let i = 0; i < allCities.length; i += BATCH_SIZE) {
    batches.push(allCities.slice(i, i + BATCH_SIZE));
  }

  for (let b = 0; b < batches.length; b++) {
    const batch = batches[b];
    const settled = await Promise.allSettled(
      batch.map(async (city) => {
        const response = await getWeatherByCoords(city.lat, city.lon);
        return adapterCitiesWeather(response.data, city);
      })
    );

    for (const result of settled) {
      if (result.status === 'fulfilled' && result.value) {
        results.push(result.value);
      }
    }

    if (b < batches.length - 1) {
      await delayApi(200);
    }
  }

  return results;
}

// ========================= Presentation =========================
function getWeatherPresentation(
  current: Partial<CurrentWeather> | null | undefined,
  t: (key: string) => string = (key) => key
): WeatherPresentation {
  if (!current) {
    return { label: t('weather.unknown'), Icon: Unknown, backgroundKey: 'cloud' };
  }

  const { weatherCode, isDay = 1 } = current;

  const weatherDescriptions: Record<number, string> = {
    0:  isDay ? t('Clear Sky') : t('Clear Night'),
    1:  t('Mainly Clear'),
    2:  t('Partly Cloudy'),
    3:  t('Overcast'),
    45: t('Fog'),
    48: t('Depositing Rime Fog'),
    51: t('Light Drizzle'),
    53: t('Moderate Drizzle'),
    55: t('Dense Drizzle'),
    61: t('Slight Rain'),
    63: t('Moderate Rain'),
    65: t('Heavy Rain'),
    71: t('Slight Snow Fall'),
    73: t('Moderate Snow Fall'),
    75: t('Heavy Snow Fall'),
    77: t('Snow Grains'),
    80: t('Slight Rain Showers'),
    81: t('Moderate Rain Showers'),
    82: t('Violent Rain Showers'),
    85: t('Slight Snow Showers'),
    86: t('Heavy Snow Showers'),
    95: t('Thunderstorm'),
    96: t('Thunderstorm with Slight Hail'),
    99: t('Thunderstorm with Heavy Hail'),
  };

  const rule = WEATHER_RULES.find((r) => r.match(weatherCode ?? -1));

  return {
    Icon: rule?.Icon || Unknown,
    label: weatherDescriptions[weatherCode ?? -1] || t('weather.unknown'),
    backgroundKey: getBackgroundKey(current),
  };
}

export function getRandomCities(dataList: CityWeather[], count: number = 3): CityWeather[] {
  if (!dataList || dataList.length === 0) return [];
  const shuffled = [...dataList].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function delayApi(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export {
  getWeatherPresentation,
  getUvMeta,
  getTempBackgroundKey,
  getWeatherGroup,
  getBackgroundKey,
  delayApi,
};
