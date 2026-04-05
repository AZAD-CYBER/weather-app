# Weather App - Vanilla JavaScript

A comprehensive weather application built with pure vanilla JavaScript to demonstrate various JavaScript concepts and best practices.

## Features

- **Current Weather**: Get real-time weather information for any city
- **5-Day Forecast**: View weather forecast for the next 5 days
- **Geolocation**: Use your current location to get weather data
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Proper error messages for various scenarios
- **Local Storage**: Remembers your last searched city and recent searches

## JavaScript Concepts Covered

This project demonstrates the following JavaScript concepts:

### Core Language Features
- **Variables and Data Types**: `let`, `const`, primitive types, objects, arrays
- **Functions**: Arrow functions, function expressions, methods
- **Control Structures**: `if/else`, `try/catch`, loops
- **Operators**: Arithmetic, comparison, logical, ternary

### Object-Oriented Programming
- **Classes**: ES6 class syntax with constructor and methods
- **Objects**: Object literals, destructuring, property access
- **this` Keyword**: Context binding in different scenarios

### DOM Manipulation
- **Element Selection**: `getElementById`, `querySelector`
- **Content Manipulation**: `textContent`, `innerHTML`, `src`
- **CSS Classes**: `classList.add()`, `classList.remove()`
- **Dynamic Element Creation**: `createElement()`, `appendChild()`

### Asynchronous Programming
- **Promises**: Creating and handling promises
- **Async/Await**: Modern asynchronous syntax
- **Fetch API**: Making HTTP requests
- **Error Handling**: `try/catch` with async functions

### Data Storage
- **Local Storage**: Storing and retrieving data
- **JSON**: Parsing and stringifying data

### APIs and Web Standards
- **Geolocation API**: Getting user's location
- **Fetch API**: Making network requests
- **Date Objects**: Working with dates and time

### Array Methods
- **forEach()**: Iterating over arrays
- **filter()**: Filtering array elements
- **map()**: Transforming array elements
- **reduce()**: Reducing arrays to single values
- **slice()**: Creating array subsets

### Modern JavaScript Features
- **Template Literals**: String interpolation
- **Destructuring**: Object and array destructuring
- **Spread Operator**: Spreading arrays and objects
- **Default Parameters**: Function parameter defaults

### Event Handling
- **Event Listeners**: Adding event handlers
- **Event Objects**: Working with event data
- **Form Submission**: Preventing default behavior

### Error Handling and Debugging
- **Try/Catch Blocks**: Exception handling
- **Console Methods**: Logging for debugging
- **User-Friendly Errors**: Displaying errors to users

## Setup Instructions

1. **Get an API Key**:
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key
   - Add your API key to the `.env` file:
     ```
     API_KEY=your_actual_api_key_here
     BASE_URL=https://api.openweathermap.org/data/2.5
     GEO_URL=https://api.openweathermap.org/geo/1.0
     ```

2. **Run the App**:
   - **Option A (Simple)**: Open `index.html` directly in your web browser
   - **Option B (Recommended)**: Use a local server to load configuration from `.env`:
     ```bash
     # Using Python (built-in)
     python3 -m http.server 8000
     
     # Using npm start (recommended for this project)
     npm run start
     
     # Using PHP
     php -S localhost:8000
     ```
   - Open `http://localhost:8000` in your browser

## How to Use

1. **Search by City**: Enter a city name in the search box and click "Search"
2. **Use Current Location**: Click "Use My Location" to get weather for your current position
3. **View Forecast**: The app automatically shows a 5-day weather forecast
4. **Recent Searches**: Your searches are saved locally for quick access

## File Structure

```
weather-app/
├── index.html      # Main HTML structure
├── style.scss      # SCSS source file
├── style.css       # Compiled CSS (generated from SCSS)
├── app.js          # Main JavaScript application
├── package.json    # Node.js dependencies and scripts
└── README.md       # This file
```

## Development Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Compile SCSS** (one-time):
   ```bash
   npm run build-css
   ```

3. **Watch for SCSS changes** (during development):
   ```bash
   npm run watch-css
   ```
   This will automatically recompile `style.css` whenever you save changes to `style.scss`.

## Styling

This project uses SCSS (Sass) for styling with:
- **Variables**: For colors, sizes, and reusable values
- **Nesting**: Organized selector hierarchy
- **Mixins**: Reusable style patterns
- **Partials**: Modular stylesheet organization (can be extended)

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