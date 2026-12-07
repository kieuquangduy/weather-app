import { NextRequest, NextResponse } from "next/server";

import { getWeatherByLocation } from "@/lib/weather-api";
import { weatherQuerySchema } from "@/schemas/weather.schema";

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;

        const validation = weatherQuerySchema.safeParse({
            location: searchParams.get("location"),
        });

        if (!validation.success) {
            return NextResponse.json(
                {
                    sucess: false,
                    message: "Invalid location",
                    errors: validation.error.flatten().fieldErrors,
                },
                { status: 400 }
            );
        }
        
        const { location } = validation.data;

        const weather = await getWeatherByLocation(location);

        return NextResponse.json({
            success: true,
            data: weather,
        });
    } catch (error) {
        console.error("Weather API error:", error);

        if (error instanceof Error) {
            if (error.name === "TimeoutError" || error.name === "AbortError") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Weather service timed out",
                    },
                    {status: 504}
                );
                    }
            if (error.message === "INVALID_LOCATION") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Location not found or invalid",
                    },
                    { status: 422 }
                );
            }
            if (error.message === "WEATHER_API_AUTH_ERROR") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Weather API authentication error",
                    },
                    { status: 502 }
                );
            }
        }
        return NextResponse.json(
            {
                success: false,
                message: "Unable to retrieve weather data",
            },
            { status: 502 }
        );
    }
}