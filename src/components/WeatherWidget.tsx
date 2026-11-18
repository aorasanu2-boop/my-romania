import { useEffect, useState } from "react";
import { Cloud, Sun, CloudRain, CloudSnow, Wind } from "lucide-react";

interface WeatherData {
  temperature: number;
  windspeed: number;
  weathercode: number;
  is_day: number;
  time: string;
}

interface Props {
  lat: number;
  lng: number;
  locationName?: string;
  compact?: boolean;
}

function WeatherIcon({ code, isDay, className }: { code: number; isDay: boolean; className?: string }) {
  if (code === 0) return isDay ? <Sun className={className} /> : <Sun className={className} />;
  if (code <= 3) return <Cloud className={className} />;
  if (code <= 67) return <CloudRain className={className} />;
  if (code <= 77) return <CloudSnow className={className} />;
  return <CloudRain className={className} />;
}

function weatherDesc(code: number): string {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 57) return "Drizzle";
  if (code <= 67) return "Rain";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  return "Thunderstorm";
}

export function WeatherWidget({ lat, lng, locationName, compact = false }: Props) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current_weather=true`)
      .then(r => r.json())
      .then(d => {
        if (active && d.current_weather) setWeather(d.current_weather);
        else if (active) setError(true);
      })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [lat, lng]);

  if (loading) {
    return (
      <div className={`animate-pulse rounded-xl bg-slate-100 ${compact ? "h-12 w-32" : "h-20"}`} />
    );
  }

  if (error || !weather) return null;

  if (compact) {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
        <WeatherIcon code={weather.weathercode} isDay={weather.is_day === 1} className="h-4 w-4 text-amber-500" />
        <span>{Math.round(weather.temperature)}°C</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50 to-blue-50 p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Current Weather</p>
          {locationName && <p className="text-sm font-semibold text-slate-900">{locationName}</p>}
        </div>
        <WeatherIcon code={weather.weathercode} isDay={weather.is_day === 1} className="h-8 w-8 text-amber-500" />
      </div>
      <div className="mt-3 flex items-end gap-2">
        <span className="text-3xl font-bold text-slate-900">{Math.round(weather.temperature)}°C</span>
        <span className="mb-1 text-sm text-slate-500">{weatherDesc(weather.weathercode)}</span>
      </div>
      <div className="mt-3 flex gap-4">
        <span className="flex items-center gap-1 text-xs text-slate-500">
          <Wind className="h-3 w-3" /> {Math.round(weather.windspeed)} km/h
        </span>
      </div>
    </div>
  );
}
