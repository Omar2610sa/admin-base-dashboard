import { useMemo } from 'react';
import i18n from '@/i18n/i18n';
import { STORAGE_KEY, type AppLanguage, supportedLngs } from '@/i18n/i18n';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const current = useMemo<AppLanguage>(() => {
    const lng = i18n.language;
    return lng === 'ar' || lng === 'en' ? lng : 'en';
  }, [i18n.language]);

  const setLanguage = (lng: AppLanguage) => {
    i18n.changeLanguage(lng);
    window.localStorage.setItem(STORAGE_KEY, lng);

    // dir/lang are handled by DirectionProvider
  };


  const {t} = useTranslation()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="lg" variant="ghost" aria-label="Language">
          <Globe className="size-5" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent sideOffset={10}>
        {supportedLngs.map((lng) => (
          <DropdownMenuItem
            key={lng}
            onClick={() => setLanguage(lng)}
            className={lng === current ? 'font-semibold' : undefined}
          >
            {lng === 'ar' ? t('arabic') : t('english')}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

