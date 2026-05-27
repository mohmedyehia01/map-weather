import { HourlyForecast } from '../../types';

interface RawHourly {
  time?: string[];
  temperature_2m?: number[];
  weather_code?: number[];
  timezone?: string;
}

function todayYMDInTZ(timezone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const y = parts.find((p) => p.type === 'year')!.value;
  const m = parts.find((p) => p.type === 'month')!.value;
  const d = parts.find((p) => p.type === 'day')!.value;

  return `${y}-${m}-${d}`;
}

export function adaptForecast(rawHourly: RawHourly): HourlyForecast[] {
  const wanted = ['09:00', '12:00', '15:00', '18:00'];
  const tz = rawHourly?.timezone || 'UTC';
  const todayDate = todayYMDInTZ(tz);

  return (rawHourly?.time || [])
    .map((time, i) => ({ time, i }))
    .filter((item) => item.time.startsWith(todayDate))
    .filter((item) => wanted.some((h) => item.time.endsWith(`T${h}`)))
    .map((item) => ({
      time: item.time,
      hour: new Date(item.time).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }),
      temperature: rawHourly?.temperature_2m?.[item.i] ?? null,
      weatherCode: rawHourly?.weather_code?.[item.i] ?? null,
    }));
}
