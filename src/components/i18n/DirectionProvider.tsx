import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { AppLanguage } from '@/i18n/i18n';
import { dirByLang, getLangFromStorage } from '@/i18n/i18n';

function toAppLanguage(maybeLng: string | undefined | null): AppLanguage {
    if (maybeLng === 'ar' || maybeLng === 'en') return maybeLng;
    try {
        return getLangFromStorage('en');
    } catch {
        return 'en';
    }
}

export default function DirectionProvider() {
    const { i18n } = useTranslation();

    useEffect(() => {
        const lang = toAppLanguage(i18n.language);
        const dir = dirByLang[lang];

        document.documentElement.lang = lang;
        document.documentElement.dir = dir;

        // Some components/third-party libs read from body too.
        document.body.dir = dir;
    }, [i18n.language]);

    return null;
}

