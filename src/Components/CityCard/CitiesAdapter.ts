import { CityMeta, CityWeather } from '../../types';

function formatHour(isotime: string | null | undefined): string | null {
  if (!isotime) return null;
  return new Date(isotime).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function adapterCitiesWeather(
  raw: any,
  metaCity: CityMeta
): CityWeather | null {
  if (!raw?.current_weather) return null;

  return {
    id: metaCity?.id ?? null,
    name: metaCity?.name ?? null,
    temperature:
      raw.current_weather?.temperature != null
        ? Math.round(raw.current_weather.temperature)
        : null,
    windspeed: raw.current_weather?.windspeed ?? null,
    time: formatHour(raw.current_weather?.time),
    weatherCode: raw.current_weather?.weathercode ?? null,
  };
}
