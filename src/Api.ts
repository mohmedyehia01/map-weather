import axios, { AxiosResponse } from 'axios';
import { WeatherParams } from './types';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

function fetchWeather(params: WeatherParams): Promise<AxiosResponse> {
  return axios.get(BASE_URL, { params: { timezone: 'auto', ...params } });
}

export function getWeatherByCoords(
  latitude: number,
  longitude: number
): Promise<AxiosResponse> {
  return fetchWeather({
    latitude,
    longitude,
    current_weather: true,
    hourly: 'temperature_2m,relativehumidity_2m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,uv_index_max',
  });
}

export function getWeatherByCity(
  latitude: number,
  longitude: number
): Promise<AxiosResponse> {
  return fetchWeather({
    latitude,
    longitude,
    current_weather: true,
    hourly: 'temperature_2m,relativehumidity_2m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,uv_index_max',
  });
}
