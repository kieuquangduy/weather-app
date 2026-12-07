
import {
  Wind,
  Droplets,
  CloudRain,
} from "lucide-react";

import type { CurrentConditions } from "@/types/weather";

interface WeatherDetailsProps {
  current: CurrentConditions;
}

export default function WeatherDetails({
  current,
}: WeatherDetailsProps) {
  const details = [
    {
      label: "Wind Speed",
      value: `${current.windspeed} km/h`,
      icon: Wind,
    },
    {
      label: "Humidity",
      value: `${current.humidity}%`,
      icon: Droplets,
    },
    {
      label: "Rain Probability",
      value: `${current.precipprob}%`,
      icon: CloudRain,
    },
  ];

  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">
        Weather Details
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {details.map((detail) => {
          const Icon = detail.icon;

          return (
            <div
              key={detail.label}
              className="rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <div className="flex items-center gap-3">
                <Icon className="text-blue-400" size={24} />

                <p className="text-sm text-slate-400">
                  {detail.label}
                </p>
              </div>

              <p className="mt-4 text-2xl font-semibold">
                {detail.value}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
