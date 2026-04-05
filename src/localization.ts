(window as unknown as { localization: Localization }).localization = {
    english: {
        meta: {
            pageTitle: 'Weather App - Vanilla JS'
        },
        strings: {
            title: 'Weather App',
            subtitle: 'Get current weather information for any city',
            languageLabel: 'Language:',
            searchPlaceholder: 'Enter city name...',
            searchButton: 'Search',
            searchAriaLabel: 'Search weather',
            locationButton: 'Use My Location',
            locationAriaLabel: 'Use current location for weather',
            searchHelp: 'Enter a city name to get weather information',
            forecastTitle: '5-Day Forecast',
            loading: 'Loading weather data...',
            footerText: 'Built with Vanilla JavaScript | Data from OpenWeatherMap'
        },
        errors: {
            enterCity: 'Please enter a city name',
            geoNotSupported: 'Geolocation is not supported by your browser',
            locationAccess: 'Unable to get your location. Please allow location access.',
            locationWeather: 'Unable to get weather for your location.',
            apiKeyMissing: 'Please set your OpenWeatherMap API key in app.js',
            cityNotFound: 'City not found: {city}',
            generic: 'Something went wrong. Please try again later.'
        }
    },
    spanish: {
        meta: {
            pageTitle: 'Aplicación del Tiempo - Vanilla JS'
        },
        strings: {
            title: 'Aplicación del Tiempo',
            subtitle: 'Obtén el clima actual para cualquier ciudad',
            languageLabel: 'Idioma:',
            searchPlaceholder: 'Introduce el nombre de una ciudad...',
            searchButton: 'Buscar',
            searchAriaLabel: 'Buscar el clima',
            locationButton: 'Usar mi ubicación',
            locationAriaLabel: 'Usar mi ubicación para el clima',
            searchHelp: 'Introduce el nombre de una ciudad para obtener información del clima',
            forecastTitle: 'Pronóstico de 5 días',
            loading: 'Cargando datos del clima...',
            footerText: 'Construido con JavaScript puro | Datos de OpenWeatherMap'
        },
        errors: {
            enterCity: 'Por favor ingresa el nombre de una ciudad',
            geoNotSupported: 'La geolocalización no es compatible con tu navegador',
            locationAccess: 'No se puede obtener tu ubicación. Permite el acceso a la ubicación.',
            locationWeather: 'No se puede obtener el clima para tu ubicación.',
            apiKeyMissing: 'Por favor configura tu clave de OpenWeatherMap en app.js',
            cityNotFound: 'Ciudad no encontrada: {city}',
            generic: 'Algo salió mal. Por favor inténtalo de nuevo más tarde.'
        }
    }
};
