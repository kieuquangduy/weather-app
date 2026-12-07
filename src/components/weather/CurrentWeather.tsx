
import type { CurrentConditions } from "@/types/weather";
import { CloudSun } from "lucide-react";

interface CurrentWeatherProps {
  current: CurrentConditions;
  timezone: string;
}

export default function CurrentWeather({
  current,
  timezone,
}: CurrentWeatherProps) {
  const formattedTime = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">
            Current weather
          </p>

          <h2 className="mt-1 text-2xl font-semibold">
            {current.conditions}
          </h2>
        </div>

        <CloudSun size={48} className="text-yellow-400" />
      </div>

      <div className="mt-8 flex items-center gap-6">
        <p className="text-6xl font-bold">
          {Math.round(current.temp)}°
        </p>

        <div className="text-sm text-slate-400">
          <p>Feels like {Math.round(current.feelslike)}°C</p>
          <p className="mt-1">Local time: {formattedTime}</p>
        </div>
      </div>

    </section>
  );
}
