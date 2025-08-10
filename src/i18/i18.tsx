import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './Locals/en/translation.json';
import ar from './Locals/ar/translation.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    react: { useSuspense: false }, // optional, can help avoid waiting issues
  });

export default i18n;
