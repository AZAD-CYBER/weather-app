let config: AppConfig = {} as AppConfig;

const configPromise: Promise<void> = fetch('.env')
    .then(async (response: Response) => {
        const text = await response.text();
        const lines = text.split('\n');

        lines.forEach((line: string) => {
            if (!line || line.startsWith('#')) return;

            const [key, value] = line.split('=');

            if (key && value) {
                config[key.trim()] = value.trim();
            }
        });

        config.apiKey = config.API_KEY || '';
        config.baseUrl = config.BASE_URL || '';
        config.geoUrl = config.GEO_URL || '';
    })
    .catch((error: Error) => {
        console.error('Failed to load .env:', error);
    });
