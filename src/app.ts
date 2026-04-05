class WeatherApp {
    private api: WeatherAPI;
    private renderer: WeatherRenderer;
    private i18n: I18nManager;
    private recentSearches: string[];

    private weatherForm: HTMLFormElement;
    private cityInput: HTMLInputElement;
    private locationBtn: HTMLButtonElement;

    constructor() {
        this.api = new WeatherAPI(config);
        this.renderer = new WeatherRenderer();
        this.i18n = new I18nManager();
        this.recentSearches = StorageService.loadRecentSearches();

        this.weatherForm = document.getElementById('weather-form') as HTMLFormElement;
        this.cityInput = document.getElementById('city-input') as HTMLInputElement;
        this.locationBtn = document.getElementById('location-btn') as HTMLButtonElement;

        this.init();
    }

    private init(): void {
        this.weatherForm.addEventListener('submit', (e: Event) => this.handleSearch(e));
        this.locationBtn.addEventListener('click', () => this.handleLocation());

        const lastCity = StorageService.getLastCity();
        if (lastCity) {
            this.cityInput.value = lastCity;
            this.searchCity(lastCity);
        }

        if (config.apiKey === 'YOUR_API_KEY_HERE') {
            this.renderer.showError(this.i18n.getString('apiKeyMissing'));
        }
    }

    private async handleSearch(event: Event): Promise<void> {
        event.preventDefault();
        const city = this.cityInput.value.trim();

        if (!city) {
            this.renderer.showError(this.i18n.getString('enterCity'));
            return;
        }

        const success = await this.searchCity(city);
        if (success) {
            this.recentSearches = StorageService.addRecentSearch(city, this.recentSearches);
        }
    }

    private async handleLocation(): Promise<void> {
        if (!navigator.geolocation) {
            this.renderer.showError(this.i18n.getString('geoNotSupported'));
            return;
        }

        this.renderer.showLoading();

        try {
            const position = await WeatherAPI.getCurrentPosition();
            const { latitude, longitude } = position.coords;
            await this.searchCoords(latitude, longitude);
        } catch {
            this.renderer.showError(this.i18n.getString('locationAccess'));
        } finally {
            this.renderer.hideLoading();
        }
    }

    private async searchCity(city: string): Promise<boolean> {
        this.renderer.showLoading();
        this.renderer.hideError();

        try {
            const weather = await this.api.getWeatherByCity(
                city,
                this.i18n.getString('cityNotFound').replace('{city}', city)
            );

            await this.loadExtras(weather, city);
            return true;
        } catch (error) {
            this.renderer.showError((error as Error).message);
            return false;
        } finally {
            this.renderer.hideLoading();
        }
    }

    private async searchCoords(lat: number, lon: number): Promise<void> {
        this.renderer.showLoading();
        this.renderer.hideError();

        try {
            const weather = await this.api.getWeatherByCoords(
                lat, lon,
                this.i18n.getString('locationWeather')
            );

            const cityName = await this.api.reverseGeocode(lat, lon);
            if (cityName) {
                this.cityInput.value = cityName;
                StorageService.saveLastCity(cityName);
                this.recentSearches = StorageService.addRecentSearch(cityName, this.recentSearches);
            }

            await this.loadExtras(weather);
        } catch (error) {
            this.renderer.showError((error as Error).message);
        } finally {
            this.renderer.hideLoading();
        }
    }

    private async loadExtras(weather: WeatherData, city?: string): Promise<void> {
        // Forecast
        if (weather.coord) {
            try {
                const forecast = city
                    ? await this.api.getForecastByCity(city)
                    : await this.api.getForecastByCoords(weather.coord.lat, weather.coord.lon);
                this.renderer.displayForecast(forecast);
            } catch {
                this.renderer.hideForecast();
            }
        }

        // UV Index
        const uvIndex = weather.coord
            ? await this.api.getUVIndex(weather.coord.lat, weather.coord.lon)
            : 'N/A';

        this.renderer.displayWeather(weather, uvIndex);

        if (city) {
            StorageService.saveLastCity(city);
        }
    }

    public getRecentSearches(): string[] {
        return [...this.recentSearches];
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    await configPromise;
    const app = new WeatherApp();
    (window as unknown as { weatherApp: WeatherApp }).weatherApp = app;
});

window.addEventListener('unhandledrejection', (event: PromiseRejectionEvent) => {
    console.error('Unhandled promise rejection:', event.reason);
});
