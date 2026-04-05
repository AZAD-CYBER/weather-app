interface AppConfig {
    apiKey: string;
    baseUrl: string;
    geoUrl: string;
    API_KEY?: string;
    BASE_URL?: string;
    GEO_URL?: string;
    [key: string]: string | undefined;
}
