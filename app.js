
class WeatherApp {
    constructor() {
        // API Configuration
        this.apiKey = config.apiKey;
        this.baseUrl = config.baseUrl;
        this.geoUrl = config.geoUrl;

        // DOM Elements
        this.weatherForm = document.getElementById('weather-form');
        this.cityInput = document.getElementById('city-input');
        this.searchBtn = document.getElementById('search-btn');
        this.locationBtn = document.getElementById('location-btn');
        this.weatherDisplay = document.getElementById('weather-display');
        this.forecastDisplay = document.getElementById('forecast-display');
        this.errorMessage = document.getElementById('error-message');
        this.loading = document.getElementById('loading');

        // Weather data elements
        this.cityName = document.getElementById('city-name');
        this.country = document.getElementById('country');
        this.weatherIcon = document.getElementById('weather-icon');
        this.temp = document.getElementById('temp');
        this.description = document.getElementById('description');
        this.feelsLike = document.getElementById('feels-like');
        this.humidity = document.getElementById('humidity');
        this.windSpeed = document.getElementById('wind-speed');
        this.pressure = document.getElementById('pressure');
        this.visibility = document.getElementById('visibility');
        this.uvIndex = document.getElementById('uv-index');
        this.lastUpdated = document.getElementById('last-updated');
        this.forecastContainer = document.getElementById('forecast-container');
        this.languageSelect = document.getElementById('language-select');
        this.currentLang = localStorage.getItem('language') || 'english';
        this.translations = window.localization || {};

        // State management
        this.currentWeather = null;
        this.forecastData = null;
        this.recentSearches = this.loadRecentSearches();

        // Initialize the app
        this.init();
    }

    init() {
        // Event listeners
        this.weatherForm.addEventListener('submit', this.handleSearch.bind(this));
        this.locationBtn.addEventListener('click', this.handleLocation.bind(this));

        if (this.languageSelect) {
            this.languageSelect.value = this.currentLang;
            this.languageSelect.addEventListener('change', this.handleLanguageChange.bind(this));
        }

        this.setLanguage(this.currentLang);

        // Load last searched city on page load
        const lastCity = localStorage.getItem('lastCity');
        if (lastCity) {
            this.cityInput.value = lastCity;
            this.getWeather(lastCity);
        }

        // Check if API key is set
        if (this.apiKey === 'YOUR_API_KEY_HERE') {
            this.showError(this.getString('apiKeyMissing'));
        }
    }

    // Event handlers
    async handleSearch(event) {
        event.preventDefault();
        const city = this.cityInput.value.trim();

        if (!city) {
            this.showError(this.getString('enterCity'));
            return;
        }

        const success = await this.getWeather(city);
        if (success) {
            this.saveToRecentSearches(city);
        }
    }

    async handleLocation() {
        if (!navigator.geolocation) {
            this.showError(this.getString('geoNotSupported'));
            return;
        }

        this.showLoading();

        try {
            const position = await this.getCurrentPosition();
            const { latitude, longitude } = position.coords;
            await this.getWeatherByCoords(latitude, longitude);
        } catch (error) {
            this.showError(this.getString('locationAccess'));
        } finally {
            this.hideLoading();
        }
    }

    // Language management
    handleLanguageChange(event) {
        this.setLanguage(event.target.value);
    }

    setLanguage(lang) {
        this.currentLang = this.translations[lang] ? lang : 'english';
        localStorage.setItem('language', this.currentLang);
        if (this.languageSelect) {
            this.languageSelect.value = this.currentLang;
        }
        document.documentElement.lang = this.currentLang === 'spanish' ? 'es' : 'en';
        this.translatePage();
    }

    translatePage() {
        const languagePack = this.translations[this.currentLang] || {};
        const strings = languagePack.strings || {};

        if (languagePack.meta && languagePack.meta.pageTitle) {
            document.title = languagePack.meta.pageTitle;
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (strings[key]) {
                el.textContent = strings[key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            if (strings[key]) {
                el.placeholder = strings[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const key = el.dataset.i18nAria;
            if (strings[key]) {
                el.setAttribute('aria-label', strings[key]);
            }
        });
    }

    getString(key, section = 'errors') {
        const languagePack = this.translations[this.currentLang] || {};
        const sectionData = languagePack[section] || {};
        return sectionData[key] || key;
    }

    async fetchJson(url, errorMessage) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(errorMessage || this.getString('generic'));
        }
        return response.json();
    }

    // Geolocation promise wrapper
    getCurrentPosition() {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000 // 5 minutes
            });
        });
    }

    // API calls
    async getWeather(city) {
        this.showLoading();
        this.hideError();

        try {
            // Get current weather
            const weatherData = await this.fetchJson(
                `${this.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`,
                this.getString('cityNotFound').replace('{city}', city)
            );
            this.currentWeather = weatherData;

            // Get 5-day forecast if available
            if (weatherData?.coord) {
                try {
                    const forecastData = await this.fetchJson(
                        `${this.baseUrl}/forecast?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
                    );
                    this.forecastData = forecastData;
                    this.displayForecast();
                } catch {
                    this.forecastData = null;
                    this.forecastDisplay.classList.add('hidden');
                }
            }

            // Get UV index
            let uvIndex = 'N/A';
            if (weatherData?.coord) {
                try {
                    const uvData = await this.fetchJson(
                        `${this.baseUrl}/uvi?lat=${weatherData.coord.lat}&lon=${weatherData.coord.lon}&appid=${this.apiKey}`
                    );
                    uvIndex = uvData.value.toFixed(1);
                } catch {
                    uvIndex = 'N/A';
                }
            }

            this.displayWeather(weatherData, uvIndex);
            this.saveLastCity(city);
            return true;
        } catch (error) {
            this.showError(error.message);
            return false;
        } finally {
            this.hideLoading();
        }
    }

    async getWeatherByCoords(lat, lon) {
        this.showLoading();
        this.hideError();

        try {
            // Get current weather by coordinates
            const weatherData = await this.fetchJson(
                `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`,
                this.getString('locationWeather')
            );
            this.currentWeather = weatherData;

            // Get city name from coordinates
            try {
                const geoData = await this.fetchJson(
                    `${this.geoUrl}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${this.apiKey}`
                );
                if (Array.isArray(geoData) && geoData.length > 0) {
                    const cityName = geoData[0].name;
                    this.cityInput.value = cityName;
                    this.saveLastCity(cityName);
                    this.saveToRecentSearches(cityName);
                }
            } catch {
                // Reverse geocoding failed, continue without saved city name.
            }

            // Get 5-day forecast
            try {
                const forecastData = await this.fetchJson(
                    `${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
                );
                this.forecastData = forecastData;
                this.displayForecast();
            } catch {
                this.forecastData = null;
                this.forecastDisplay.classList.add('hidden');
            }

            // Get UV index
            let uvIndex = 'N/A';
            try {
                const uvData = await this.fetchJson(
                    `${this.baseUrl}/uvi?lat=${lat}&lon=${lon}&appid=${this.apiKey}`
                );
                uvIndex = uvData.value.toFixed(1);
            } catch {
                uvIndex = 'N/A';
            }

            this.displayWeather(weatherData, uvIndex);

        } catch (error) {
            this.showError(error.message);
        } finally {
            this.hideLoading();
        }
    }

    // Display functions
    displayWeather(data, uvIndex) {
        // Destructuring assignment
        const {
            name: city,
            sys: { country },
            main: { temp, feels_like, humidity, pressure },
            weather: [{ description, icon }],
            wind: { speed },
            visibility,
            dt
        } = data;

        // Update DOM elements
        this.cityName.textContent = city;
        this.country.textContent = country;
        this.weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
        this.weatherIcon.alt = description;
        this.temp.textContent = Math.round(temp);
        this.description.textContent = description;
        this.feelsLike.textContent = `${Math.round(feels_like)}°C`;
        this.humidity.textContent = humidity;
        this.windSpeed.textContent = (speed * 3.6).toFixed(1); // Convert m/s to km/h
        this.pressure.textContent = pressure;
        this.visibility.textContent = (visibility / 1000).toFixed(1); // Convert m to km
        this.uvIndex.textContent = uvIndex;
        this.lastUpdated.textContent = this.formatDate(new Date(dt * 1000));

        // Show weather display
        this.weatherDisplay.classList.remove('hidden');
    }

    displayForecast() {
        if (!this.forecastData) return;

        // Clear previous forecast
        this.forecastContainer.innerHTML = '';

        // Group forecast by day and get daily forecasts
        const dailyForecasts = this.processForecastData(this.forecastData.list);

        // Display next 5 days
        dailyForecasts.slice(0, 5).forEach(day => {
            const forecastCard = this.createForecastCard(day);
            this.forecastContainer.appendChild(forecastCard);
        });

        this.forecastDisplay.classList.remove('hidden');
    }

    processForecastData(forecastList) {
        const dailyData = {};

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

        // Convert to array and calculate min/max temps
        return Object.values(dailyData).map(day => ({
            ...day,
            minTemp: Math.min(...day.temps),
            maxTemp: Math.max(...day.temps)
        }));
    }

    createForecastCard(dayData) {
        const card = document.createElement('div');
        card.className = 'forecast-card';

        card.innerHTML = `
            <div class="forecast-date">${this.formatDateShort(dayData.date)}</div>
            <div class="forecast-icon">
                <img src="https://openweathermap.org/img/wn/${dayData.weather.icon}.png"
                     alt="${dayData.weather.description}">
            </div>
            <div class="forecast-temp">${Math.round(dayData.maxTemp)}° / ${Math.round(dayData.minTemp)}°</div>
            <div class="forecast-desc">${dayData.weather.description}</div>
        `;

        return card;
    }

    // Utility functions
    formatDate(date) {
        return date.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatDateShort(date) {
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.remove('hidden');
        this.weatherDisplay.classList.add('hidden');
        this.forecastDisplay.classList.add('hidden');
    }

    hideError() {
        this.errorMessage.classList.add('hidden');
    }

    showLoading() {
        this.loading.classList.remove('hidden');
    }

    hideLoading() {
        this.loading.classList.add('hidden');
    }

    // Local Storage functions
    saveLastCity(city) {
        localStorage.setItem('lastCity', city);
    }

    loadRecentSearches() {
        try {
            const searches = localStorage.getItem('recentSearches');
            return searches ? JSON.parse(searches) : [];
        } catch {
            return [];
        }
    }

    saveToRecentSearches(city) {
        // Remove if already exists
        this.recentSearches = this.recentSearches.filter(search =>
            search.toLowerCase() !== city.toLowerCase()
        );

        // Add to beginning
        this.recentSearches.unshift(city);

        // Keep only last 5 searches
        this.recentSearches = this.recentSearches.slice(0, 5);

        localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches));
    }

    // Public method to get recent searches (could be used for autocomplete)
    getRecentSearches() {
        return [...this.recentSearches];
    }
}

// Array methods demonstration
const weatherUtils = {
    // Filter cities by temperature
    filterCitiesByTemp: (cities, minTemp) => {
        return cities.filter(city => city.temp >= minTemp);
    },

    // Sort cities by temperature
    sortCitiesByTemp: (cities, ascending = true) => {
        return [...cities].sort((a, b) => {
            return ascending ? a.temp - b.temp : b.temp - a.temp;
        });
    },

    // Calculate average temperature
    calculateAverageTemp: (temperatures) => {
        return temperatures.reduce((sum, temp) => sum + temp, 0) / temperatures.length;
    },

    // Convert temperature units
    celsiusToFahrenheit: (celsius) => {
        return (celsius * 9/5) + 32;
    },

    fahrenheitToCelsius: (fahrenheit) => {
        return (fahrenheit - 32) * 5/9;
    }
};

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    await configPromise;
    const weatherApp = new WeatherApp();

    // Expose weatherUtils globally for console testing
    window.weatherUtils = weatherUtils;
    window.weatherApp = weatherApp;
});

// Error handling for unhandled promise rejections
window.addEventListener('unhandledrejection', event => {
    console.error('Unhandled promise rejection:', event.reason);
});

// Service Worker registration (for PWA capabilities - advanced feature)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Note: You would need to create a service-worker.js file for this to work
        // navigator.serviceWorker.register('/service-worker.js');
    });
}