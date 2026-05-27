// ============================================
// Global Types - Weather App
// ============================================

export interface WeatherParams {
  latitude: number;
  longitude: number;
  current_weather?: boolean;
  hourly?: string;
  daily?: string;
  timezone?: string;
}

export interface CurrentWeather {
  cityName?: string;
  temperature: number | null;
  windspeed: number | null;
  humidity: number;
  time: string | null;
  weatherCode: number | null;
  isDay: number;
  visibility?: number;
}

export interface DailyWeather {
  day: string;
  minTemp: number | null;
  maxTemp: number | null;
  uvValue: number | null;
  uvLevel: string | null;
}

export interface HourlyForecast {
  time: string;
  hour: string;
  temperature: number | null;
  weatherCode: number | null;
}

export interface WeatherData {
  cityName: string;
  current: CurrentWeather;
  today: HourlyForecast[];
  daily: DailyWeather[];
}

export interface CityWeather {
  id: string | null;
  name: string | null;
  temperature: number | null;
  windspeed: number | null;
  time: string | null;
  weatherCode: number | null;
}

export interface CityMeta {
  name: string;
  lat: number;
  lon: number;
  id: string;
}

export interface GeoResult {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export interface WeatherPresentation {
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  backgroundKey: string;
}

export interface UvMeta {
  label: string;
  color: string;
}

export type BackgroundKey =
  | 'cold' | 'mild' | 'hot' | 'rain' | 'thunder'
  | 'night' | 'cloud' | 'clear' | 'foggy' | 'warm' | 'default';

export type WeatherGroup =
  | 'clear' | 'cloudy' | 'fog' | 'rain' | 'rain-shower'
  | 'snow' | 'thunder' | 'unknown';
