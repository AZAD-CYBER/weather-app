class I18nManager {
    private currentLang: string;
    private translations: Localization;
    private languageSelect: HTMLSelectElement | null;

    constructor() {
        this.translations = (window as unknown as { localization: Localization }).localization || {};
        this.languageSelect = document.getElementById('language-select') as HTMLSelectElement | null;
        this.currentLang = StorageService.getLanguage();

        if (this.languageSelect) {
            this.languageSelect.value = this.currentLang;
            this.languageSelect.addEventListener('change', (e: Event) => {
                this.setLanguage((e.target as HTMLSelectElement).value);
            });
        }

        this.setLanguage(this.currentLang);
    }

    setLanguage(lang: string): void {
        this.currentLang = this.translations[lang] ? lang : 'english';
        StorageService.saveLanguage(this.currentLang);

        if (this.languageSelect) {
            this.languageSelect.value = this.currentLang;
        }

        document.documentElement.lang = this.currentLang === 'spanish' ? 'es' : 'en';
        this.translatePage();
    }

    getString(key: string, section: string = 'errors'): string {
        const languagePack = this.translations[this.currentLang] || {} as LanguagePack;
        const sectionData = (languagePack as unknown as Record<string, Record<string, string>>)[section] || {};
        return sectionData[key] || key;
    }

    private translatePage(): void {
        const languagePack = this.translations[this.currentLang] || {} as LanguagePack;
        const strings = languagePack.strings || {} as LocalizationStrings;

        if (languagePack.meta && languagePack.meta.pageTitle) {
            document.title = languagePack.meta.pageTitle;
        }

        document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n as keyof LocalizationStrings;
            if (strings[key]) {
                el.textContent = strings[key];
            }
        });

        document.querySelectorAll<HTMLElement>('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder as keyof LocalizationStrings;
            if (strings[key]) {
                (el as HTMLInputElement).placeholder = strings[key];
            }
        });

        document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach(el => {
            const key = el.dataset.i18nAria as keyof LocalizationStrings;
            if (strings[key]) {
                el.setAttribute('aria-label', strings[key]);
            }
        });
    }
}
