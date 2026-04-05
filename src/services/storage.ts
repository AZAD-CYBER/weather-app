class StorageService {
    static getLastCity(): string | null {
        return localStorage.getItem('lastCity');
    }

    static saveLastCity(city: string): void {
        localStorage.setItem('lastCity', city);
    }

    static getLanguage(): string {
        return localStorage.getItem('language') || 'english';
    }

    static saveLanguage(lang: string): void {
        localStorage.setItem('language', lang);
    }

    static loadRecentSearches(): string[] {
        try {
            const searches = localStorage.getItem('recentSearches');
            return searches ? JSON.parse(searches) : [];
        } catch {
            return [];
        }
    }

    static saveRecentSearches(searches: string[]): void {
        localStorage.setItem('recentSearches', JSON.stringify(searches));
    }

    static addRecentSearch(city: string, existing: string[]): string[] {
        const filtered = existing.filter(s => s.toLowerCase() !== city.toLowerCase());
        filtered.unshift(city);
        const updated = filtered.slice(0, 5);
        StorageService.saveRecentSearches(updated);
        return updated;
    }
}
