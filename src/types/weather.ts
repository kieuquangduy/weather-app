
export interface WeatherHour {
  datetime: string;
  datetimeEpoch: number;
  temp: number;
  feelslike: number;
  humidity: number;
  windspeed: number;
  precipprob: number;
  conditions: string;
  icon: string;
}

export interface WeatherDay {
  datetime: string;
  hours: WeatherHour[];
}

export interface CurrentConditions {
  datetime: string;
  datetimeEpoch: number;
  temp: number;
  feelslike: number;
  humidity: number;
  windspeed: number;
  precipprob: number;
  conditions: string;
  icon: string;
}

export interface VisualCrossingResponse {
  resolvedAddress: string;
  timezone: string;
  currentConditions: CurrentConditions;
  days: WeatherDay[];
}

export interface WeatherApiSuccess {
    success: true;
    data: VisualCrossingResponse;
}

export interface WeatherApiError {
    success: false;
    message: string;
    errors?: Record<string, string[]> | undefined;
}

export type WeatherApiResponse = WeatherApiSuccess | WeatherApiError;

