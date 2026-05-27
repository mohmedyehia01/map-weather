import { adaptForecast } from './Components/ForecastCard/adaptForecast';
import { WeatherData, DailyWeather, CurrentWeather } from './types';

type UvLevel = 'low' | 'moderate' | 'high' | 'very-high' | 'extreme';

function uvLevelFromValue(uv: number): UvLevel {
  if (uv <= 2) return 'low';
  if (uv <= 5) return 'moderate';
  if (uv <= 7) return 'high';
  if (uv <= 10) return 'very-high';
  return 'extreme';
}

function formatHour(isotime: string | null | undefined): string | null {
  if (!isotime) return null;
  return new Date(isotime).toLocaleTimeString('en-us', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function adapterWeather(raw: any, name: string = 'Egypt'): WeatherData | null {
  if (!raw) return null;

  const weatherCode: number | null =
    raw.current_weather?.weathercode ??
    raw.current_weather?.weatherCode ??
    null;

  const current: CurrentWeather = {
    cityName: name,
    temperature:
      raw.current_weather?.temperature != null
        ? Math.round(raw.current_weather.temperature)
        : null,
    windspeed: raw.current_weather?.windspeed ?? null,
    humidity: raw.hourly?.relativehumidity_2m?.[0] ?? 0,
    time: formatHour(raw.current_weather?.time) ?? null,
    weatherCode,
    isDay: raw.current_weather?.is_day ?? 1,
  };

  const today = adaptForecast({ ...raw.hourly, timezone: raw.timezone });

  const daily: DailyWeather[] = (raw.daily?.time || []).map(
    (day: string, index: number) => {
      const uvValue: number | null = raw.daily?.uv_index_max?.[index] ?? null;
      return {
        day,
        minTemp:
          raw.daily?.temperature_2m_min?.[index] != null
            ? Math.round(raw.daily.temperature_2m_min[index])
            : null,
        maxTemp:
          raw.daily?.temperature_2m_max?.[index] != null
            ? Math.round(raw.daily.temperature_2m_max[index])
            : null,
        uvValue,
        uvLevel: uvValue != null ? uvLevelFromValue(uvValue) : null,
      };
    }
  );

  return { cityName: name, current, today, daily };
}
