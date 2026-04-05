// OpenWeatherMap API response types

interface WeatherCondition {
    id: number;
    main: string;
    description: string;
    icon: string;
}

interface WeatherData {
    name: string;
    coord: {
        lat: number;
        lon: number;
    };
    sys: {
        country: string;
    };
    main: {
        temp: number;
        feels_like: number;
        humidity: number;
        pressure: number;
    };
    weather: WeatherCondition[];
    wind: {
        speed: number;
    };
    visibility: number;
    dt: number;
}

interface ForecastItem {
    dt: number;
    main: {
        temp: number;
        feels_like: number;
        humidity: number;
        pressure: number;
    };
    weather: WeatherCondition[];
}

interface ForecastData {
    list: ForecastItem[];
}

interface GeoLocation {
    name: string;
    lat: number;
    lon: number;
    country: string;
}

interface UVData {
    value: number;
}

interface DailyForecast {
    date: Date;
    temps: number[];
    weather: WeatherCondition;
    main: ForecastItem['main'];
    minTemp?: number;
    maxTemp?: number;
}

interface ProcessedDailyForecast extends DailyForecast {
    minTemp: number;
    maxTemp: number;
}

interface CityTemp {
    name: string;
    temp: number;
}
