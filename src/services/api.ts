class WeatherAPI {
    private baseUrl: string;
    private geoUrl: string;
    private apiKey: string;

    constructor(config: AppConfig) {
        this.baseUrl = config.baseUrl;
        this.geoUrl = config.geoUrl;
        this.apiKey = config.apiKey;
    }

    private async fetchJson<T>(url: string, errorMessage?: string): Promise<T> {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(errorMessage || 'Something went wrong');
        }
        return response.json() as Promise<T>;
    }

    async getWeatherByCity(city: string, errorMessage?: string): Promise<WeatherData> {
        return this.fetchJson<WeatherData>(
            `${this.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`,
            errorMessage
        );
    }

    async getWeatherByCoords(lat: number, lon: number, errorMessage?: string): Promise<WeatherData> {
        return this.fetchJson<WeatherData>(
            `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`,
            errorMessage
        );
    }

    async getForecastByCity(city: string): Promise<ForecastData> {
        return this.fetchJson<ForecastData>(
            `${this.baseUrl}/forecast?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
        );
    }

    async getForecastByCoords(lat: number, lon: number): Promise<ForecastData> {
        return this.fetchJson<ForecastData>(
            `${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
        );
    }

    async getUVIndex(lat: number, lon: number): Promise<string> {
        try {
            const uvData = await this.fetchJson<UVData>(
                `${this.baseUrl}/uvi?lat=${lat}&lon=${lon}&appid=${this.apiKey}`
            );
            return uvData.value.toFixed(1);
        } catch {
            return 'N/A';
        }
    }

    async reverseGeocode(lat: number, lon: number): Promise<string | null> {
        try {
            const geoData = await this.fetchJson<GeoLocation[]>(
                `${this.geoUrl}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${this.apiKey}`
            );
            if (Array.isArray(geoData) && geoData.length > 0) {
                return geoData[0].name;
            }
        } catch {
            // Reverse geocoding failed
        }
        return null;
    }

    static getCurrentPosition(): Promise<GeolocationPosition> {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000
            });
        });
    }
}
