
import type { WeatherDay } from "@/types/weather";

interface HourlyForecastProps {
  days: WeatherDay[];
  timezone: string;
}

export default function HourlyForecast({
  days,
  timezone,
}: HourlyForecastProps) {
  const now = Math.floor(Date.now() / 1000);

  const hourlyData = days
    .flatMap((day) => day.hours)
    .filter((hour) => {
      return (
        hour.datetimeEpoch >= now - 24 * 60 * 60 &&
        hour.datetimeEpoch <= now + 24 * 60 * 60
      );
    })
    .sort((a, b) => a.datetimeEpoch - b.datetimeEpoch);

  const previousHours = hourlyData.filter(
    (hour) => hour.datetimeEpoch < now
  );

  const nextHours = hourlyData.filter(
    (hour) => hour.datetimeEpoch >= now
  );

  function formatHour(epoch: number) {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(epoch * 1000));
  }

  function renderHours(
    hours: typeof hourlyData,
    title: string
  ) {
    return (
      <div className="mt-6">
        <h3 className="mb-3 font-medium text-slate-300">
          {title}
        </h3>

        {hours.length === 0 ? (
          <p className="text-sm text-slate-500">
            No hourly data available.
          </p>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-4">
            {hours.map((hour) => (
              <div
                key={hour.datetimeEpoch}
                className="min-w-28 rounded-xl border border-slate-800 bg-slate-900 p-4 text-center"
              >
                <p className="text-xs text-slate-400">
                  {formatHour(hour.datetimeEpoch)}
                </p>

                <p className="my-3 text-2xl font-semibold">
                  {Math.round(hour.temp)}°
                </p>

                <p className="text-xs text-slate-400">
                  Rain: {hour.precipprob}%
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  {hour.conditions}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold">
        48-Hour Weather Outlook
      </h2>

      {renderHours(previousHours, "Previous 24 Hours")}

      {renderHours(nextHours, "Next 24 Hours")}
    </section>
  );
}
