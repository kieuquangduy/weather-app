"use client";

import { useState } from "react";

import WeatherSearch from "./WeatherSearch";
import WeatherDetails from "./WeatherDetails";
import CurrentWeather from "./CurrentWeather";
import HourlyForecast from "./HourlyForecast";

import { fetchWeather } from "@/lib/weather-client";
import type { VisualCrossingResponse } from "@/types/weather";

type WeatherStatus = "idle" | "loading" | "success" | "error";

export default function WeatherDashboard() {
    const [location, setLocation] = useState("");
    const [weather, setWeather] = useState<VisualCrossingResponse | null>(null);
    const [status, setStatus] = useState<WeatherStatus>("idle");
    const [error, setError] = useState("");

    async function handleSearch(searchLocation: string) {
        const normalizedLocation = searchLocation.trim();

        if (!normalizedLocation) {
            return;
    }

    setLocation(normalizedLocation);
    setStatus("loading");
    setError("");

    try {
        const data = await fetchWeather(normalizedLocation);
        setWeather(data);
        setStatus("success");
    } catch (err) {
        setWeather(null);
        setStatus("error");

        setError(
            err instanceof Error ? err.message : "An unknown error occurred"
        );
    }
}

async function handleRefresh() {
    if(!location) return;

    await handleSearch(location);
}
     return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-10">

        <header className="mb-8">
          <h1 className="text-3xl font-bold">
            Weather App
          </h1>

          <p className="mt-2 text-slate-400">
            Check the weather anywhere in the world.
          </p>
        </header>

        <WeatherSearch
          location={location}
          onLocationChange={setLocation}
          onSearch={handleSearch}
          loading={status === "loading"}
        />

        {status === "idle" && (
          <div className="mt-12 text-center">
            <p className="text-slate-400">
              Search for a city to see its weather.
            </p>
          </div>
        )}

        {status === "loading" && (
          <div
            className="mt-12 text-center"
            role="status"
            aria-live="polite"
          >
            <p className="animate-pulse text-slate-300">
              Loading weather data...
            </p>
          </div>
        )}

        {status === "error" && (
          <div
            className="mt-12 rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center"
            role="alert"
          >
            <h2 className="font-semibold text-red-400">
              Unable to load weather
            </h2>

            <p className="mt-2 text-sm text-slate-300">
              {error}
            </p>

            <button
              onClick={() => handleSearch(location)}
              className="mt-4 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium hover:bg-red-600"
            >
              Try again
            </button>
          </div>
        )}

        {status === "success" && weather && (
          <div className="mt-8 space-y-6">

            <div className="flex items-center justify-between">
              <p className="text-slate-400">
                Weather for {weather.resolvedAddress}
              </p>

              <button
                type="button"
                onClick={handleRefresh}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
              >
                Refresh
              </button>
            </div>

            <CurrentWeather
              current={weather.currentConditions}
              timezone={weather.timezone}
            />

            <WeatherDetails
              current={weather.currentConditions}
            />

            <HourlyForecast
              days={weather.days}
              timezone={weather.timezone}
            />

          </div>
        )}

      </div>
    </main>
  );
}