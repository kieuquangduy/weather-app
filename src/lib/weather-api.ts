
import "server-only";

import type { VisualCrossingResponse } from "@/types/weather";

const BASE_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";

export async function getWeatherByLocation(
  location: string
): Promise<VisualCrossingResponse> {
  const apiKey = process.env.VISUAL_CROSSING_API_KEY;

  if (!apiKey) {
    throw new Error("Weather API is not configured");
  }

  const encodedLocation = encodeURIComponent(location);

  
const now = Date.now();

const startDate = new Date(
  now - 24 * 60 * 60 * 1000
).toISOString().slice(0, 10);

const endDate = new Date(
  now + 24 * 60 * 60 * 1000
).toISOString().slice(0, 10);

const url = new URL(
  `${BASE_URL}/${encodedLocation}/${startDate}/${endDate}`
);

url.searchParams.set("key", apiKey);
url.searchParams.set("unitGroup", "metric");
url.searchParams.set("include", "current,hours,days");
url.searchParams.set("contentType", "json");
;

  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error("INVALID_LOCATION");
    }

    if (response.status === 401 || response.status === 403) {
      throw new Error("WEATHER_API_AUTH_ERROR");
    }

    throw new Error("WEATHER_API_ERROR");
  }

  const data = (await response.json()) as VisualCrossingResponse;

  return data;
}
