# Weather App - TypeScript

A comprehensive weather application built with TypeScript to demonstrate various JavaScript/TypeScript concepts and best practices.

## Features

- **Current Weather**: Get real-time weather information for any city
- **5-Day Forecast**: View weather forecast for the next 5 days
- **Geolocation**: Use your current location to get weather data
- **Multi-language**: English and Spanish support (i18n)
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Proper error messages for various scenarios
- **Local Storage**: Remembers your last searched city and recent searches

## Tech Stack

- **TypeScript** — Strict type-checked source code
- **SCSS (Sass)** — Compiled to CSS
- **OpenWeatherMap API** — Weather data provider
- **No frameworks** — Pure vanilla TS/HTML/CSS

## Project Structure

```
weather-app/
├── src/
│   ├── types/
│   │   ├── config.ts          # AppConfig interface
│   │   ├── localization.ts    # i18n types (LanguagePack, Localization)
│   │   └── weather.ts         # API response types (WeatherData, ForecastData, etc.)
│   ├── services/
│   │   ├── api.ts             # WeatherAPI class (all HTTP calls)
│   │   └── storage.ts         # StorageService (localStorage helpers)
│   ├── ui/
│   │   ├── i18n.ts            # I18nManager (language switching & DOM translation)
│   │   └── renderer.ts        # WeatherRenderer (DOM display logic)
│   ├── utils.ts               # Date formatting, temperature conversion
│   ├── config.ts              # .env file loader
│   ├── localization.ts        # i18n string data (English, Spanish)
│   └── app.ts                 # App orchestrator (event handling & coordination)
├── dist/                      # Compiled JS output (gitignored)
├── index.html                 # Main HTML
├── styles.scss                # SCSS source
├── style.css                  # Compiled CSS
├── tsconfig.json              # TypeScript config
├── package.json               # Dependencies & scripts
└── README.md
```

## Setup Instructions

1. **Get an API Key**:
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key
   - Create a `.env` file in the project root:
     ```
     API_KEY=your_actual_api_key_here
     BASE_URL=https://api.openweathermap.org/data/2.5
     GEO_URL=https://api.openweathermap.org/geo/1.0
     ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Build & Run**:
   ```bash
   npm run build    # Compile TypeScript + SCSS
   npm start        # Start local server
   ```
   Open `http://localhost:8080` in your browser.

## NPM Scripts

| Script | Description |
|---|---|
| `npm run build:ts` | Compile TypeScript to `dist/` |
| `npm run watch:ts` | Watch & recompile TS on save |
| `npm run build:css` | Compile SCSS to CSS |
| `npm run watch:css` | Watch & recompile SCSS on save |
| `npm run build` | Build both TS + CSS |
| `npm run dev` | Build everything + start server |
| `npm start` | Start http-server |

## Development

Run two terminals for live reloading during development:

```bash
# Terminal 1: Watch TypeScript
npm run watch:ts

# Terminal 2: Watch SCSS
npm run watch:css
```

Then open `index.html` via a local server (`npm start`).

## How to Use

1. **Search by City**: Enter a city name in the search box and click "Search"
2. **Use Current Location**: Click "Use My Location" to get weather for your current position
3. **View Forecast**: The app automatically shows a 5-day weather forecast
4. **Change Language**: Use the language dropdown to switch between English and Spanish
5. **Recent Searches**: Your searches are saved locally for quick access

## Architecture

The app follows a clean separation of concerns:

- **`WeatherAPI`** — Handles all HTTP requests to OpenWeatherMap
- **`StorageService`** — Abstracts localStorage operations
- **`I18nManager`** — Manages language switching and DOM translation
- **`WeatherRenderer`** — Renders weather data and forecasts to the DOM
- **`WeatherApp`** — Slim orchestrator that wires everything together

## Browser Compatibility

- Modern browsers with ES6+ support
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## API Usage

This app uses the OpenWeatherMap API:
- Current Weather API
- 5 Day / 3 Hour Forecast API
- UV Index API
- Geocoding API

## Learning Objectives

By building and studying this app, you'll learn:
- How to structure a JavaScript application
- Best practices for async programming
- DOM manipulation techniques
- Error handling patterns
- Working with external APIs
- Local storage management
- Responsive design principles
- Event-driven programming

## Extensions to Try

Once you understand the basics, try adding:
- Weather alerts and notifications
- Favorite cities list
- Temperature unit conversion (Celsius/Fahrenheit)
- Weather maps integration
- Historical weather data
- Progressive Web App (PWA) features

## Troubleshooting

**API Key Issues**:
- Make sure your API key is correctly set in `app.js`
- Check that your API key is active and has the required permissions

**Geolocation Not Working**:
- Ensure you're accessing the app over HTTPS (required for geolocation)
- Allow location permissions when prompted

**CORS Errors**:
- Use a local server instead of opening the HTML file directly
- This is a browser security feature

## License

This project is for educational purposes. The weather data is provided by OpenWeatherMap.