import type {
    WeatherApiResponse,
    VisualCrossingResponse,

} from "@/types/weather";

export async function fetchWeather(
    location: string
): Promise<VisualCrossingResponse> {
    const params = new URLSearchParams({
        location,
    });

    const response = await fetch(`/api/weather?${params.toString()}`, {
        method: "GET",
        cache: "no-store"
    });

    const result = (await response.json()) as WeatherApiResponse;

    if (!response.ok || !result.success) {
        throw new Error(result.success ? "Unable to retrieve weather data" : result.message);
    }

    return result.data;
}