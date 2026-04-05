interface LocalizationStrings {
    title: string;
    subtitle: string;
    languageLabel: string;
    searchPlaceholder: string;
    searchButton: string;
    searchAriaLabel: string;
    locationButton: string;
    locationAriaLabel: string;
    searchHelp: string;
    forecastTitle: string;
    loading: string;
    footerText: string;
}

interface LocalizationErrors {
    enterCity: string;
    geoNotSupported: string;
    locationAccess: string;
    locationWeather: string;
    apiKeyMissing: string;
    cityNotFound: string;
    generic: string;
}

interface LanguagePack {
    meta: {
        pageTitle: string;
    };
    strings: LocalizationStrings;
    errors: LocalizationErrors;
}

interface Localization {
    [language: string]: LanguagePack;
}
