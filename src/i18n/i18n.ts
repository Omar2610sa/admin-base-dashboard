import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpBackend from 'i18next-http-backend';

export const STORAGE_KEY = 'lang';

export type AppLanguage = 'en' | 'ar';

export const supportedLngs: AppLanguage[] = ['en', 'ar'];

export const dirByLang: Record<AppLanguage, 'ltr' | 'rtl'> = {
    en: 'ltr',
    ar: 'rtl',
};

export function getLangFromStorage(fallback: AppLanguage = 'en'): AppLanguage {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'ar') return stored;
    return fallback;
}

export function getDirForLang(lang: AppLanguage): 'ltr' | 'rtl' {
    return dirByLang[lang];
}

function initI18n() {
    if (i18n.isInitialized) return i18n;

    const initialLng = (() => {
        try {
            return getLangFromStorage('en');
        } catch {
            return 'en';
        }
    })();

    i18n
        .use(HttpBackend)
        .use(initReactI18next)
        .init({
            fallbackLng: 'en',
            supportedLngs,
            lng: initialLng,

            ns: ['translation'],
            defaultNS: 'translation',

            interpolation: {
                escapeValue: false,
            },

            backend: {
                loadPath: '/locale/{{lng}}/translation.json',
            },

            react: {
                useSuspense: false,
            },
        });

    return i18n;
}

// Initialize eagerly for app-wide availability.
initI18n();

export default i18n;

