class WeatherRenderer {
    private cityName: HTMLElement;
    private country: HTMLElement;
    private weatherIcon: HTMLImageElement;
    private temp: HTMLElement;
    private description: HTMLElement;
    private feelsLike: HTMLElement;
    private humidity: HTMLElement;
    private windSpeed: HTMLElement;
    private pressure: HTMLElement;
    private visibilityEl: HTMLElement;
    private uvIndex: HTMLElement;
    private lastUpdated: HTMLElement;
    private forecastContainer: HTMLElement;
    private weatherDisplay: HTMLElement;
    private forecastDisplay: HTMLElement;
    private errorMessage: HTMLElement;
    private loading: HTMLElement;

    constructor() {
        this.cityName = document.getElementById('city-name') as HTMLElement;
        this.country = document.getElementById('country') as HTMLElement;
        this.weatherIcon = document.getElementById('weather-icon') as HTMLImageElement;
        this.temp = document.getElementById('temp') as HTMLElement;
        this.description = document.getElementById('description') as HTMLElement;
        this.feelsLike = document.getElementById('feels-like') as HTMLElement;
        this.humidity = document.getElementById('humidity') as HTMLElement;
        this.windSpeed = document.getElementById('wind-speed') as HTMLElement;
        this.pressure = document.getElementById('pressure') as HTMLElement;
        this.visibilityEl = document.getElementById('visibility') as HTMLElement;
        this.uvIndex = document.getElementById('uv-index') as HTMLElement;
        this.lastUpdated = document.getElementById('last-updated') as HTMLElement;
        this.forecastContainer = document.getElementById('forecast-container') as HTMLElement;
        this.weatherDisplay = document.getElementById('weather-display') as HTMLElement;
        this.forecastDisplay = document.getElementById('forecast-display') as HTMLElement;
        this.errorMessage = document.getElementById('error-message') as HTMLElement;
        this.loading = document.getElementById('loading') as HTMLElement;
    }

    displayWeather(data: WeatherData, uvIndex: string): void {
        const {
            name: city,
            sys: { country },
            main: { temp, feels_like, humidity, pressure },
            weather: [{ description, icon }],
            wind: { speed },
            visibility,
            dt
        } = data;

        this.cityName.textContent = city;
        this.country.textContent = country;
        this.weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
        this.weatherIcon.alt = description;
        this.temp.textContent = Math.round(temp).toString();
        this.description.textContent = description;
        this.feelsLike.textContent = `${Math.round(feels_like)}°C`;
        this.humidity.textContent = humidity.toString();
        this.windSpeed.textContent = (speed * 3.6).toFixed(1);
        this.pressure.textContent = pressure.toString();
        this.visibilityEl.textContent = (visibility / 1000).toFixed(1);
        this.uvIndex.textContent = uvIndex;
        this.lastUpdated.textContent = formatDate(new Date(dt * 1000));

        this.weatherDisplay.classList.remove('hidden');
    }

    displayForecast(forecastData: ForecastData): void {
        this.forecastContainer.innerHTML = '';

        const dailyForecasts = this.processForecastData(forecastData.list);

        dailyForecasts.slice(0, 5).forEach(day => {
            const card = this.createForecastCard(day);
            this.forecastContainer.appendChild(card);
        });

        this.forecastDisplay.classList.remove('hidden');
    }

    hideForecast(): void {
        this.forecastDisplay.classList.add('hidden');
    }

    showError(message: string): void {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.remove('hidden');
        this.weatherDisplay.classList.add('hidden');
        this.forecastDisplay.classList.add('hidden');
    }

    hideError(): void {
        this.errorMessage.classList.add('hidden');
    }

    showLoading(): void {
        this.loading.classList.remove('hidden');
    }

    hideLoading(): void {
        this.loading.classList.add('hidden');
    }

    private processForecastData(forecastList: ForecastItem[]): ProcessedDailyForecast[] {
        const dailyData: Record<string, DailyForecast> = {};

        forecastList.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dayKey = date.toDateString();

            if (!dailyData[dayKey]) {
                dailyData[dayKey] = {
                    date: date,
                    temps: [],
                    weather: item.weather[0],
                    main: item.main
                };
            }

            dailyData[dayKey].temps.push(item.main.temp);
        });

        return Object.values(dailyData).map(day => ({
            ...day,
            minTemp: Math.min(...day.temps),
            maxTemp: Math.max(...day.temps)
        }));
    }

    private createForecastCard(dayData: ProcessedDailyForecast): HTMLDivElement {
        const card = document.createElement('div');
        card.className = 'forecast-card';

        card.innerHTML = `
            <div class="forecast-date">${formatDateShort(dayData.date)}</div>
            <div class="forecast-icon">
                <img src="https://openweathermap.org/img/wn/${dayData.weather.icon}.png"
                     alt="${dayData.weather.description}">
            </div>
            <div class="forecast-temp">${Math.round(dayData.maxTemp)}° / ${Math.round(dayData.minTemp)}°</div>
            <div class="forecast-desc">${dayData.weather.description}</div>
        `;

        return card;
    }
}
