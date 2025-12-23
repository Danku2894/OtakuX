import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';

import en from './locales/en.json';
import vi from './locales/vi.json';
import jp from './locales/jp.json';

const LANGUAGES = {
  en: { translation: en },
  vi: { translation: vi },
  jp: { translation: jp },
};

const LANGUAGE_DETECTOR = {
  type: 'languageDetector' as const,
  async: true,
  detect: async (callback: (lang: string) => void) => {
    try {
      // 1. Check AsyncStorage
      const storedLanguage = await AsyncStorage.getItem('OtakuX_Language');
      if (storedLanguage) {
        return callback(storedLanguage);
      }
      
      // 2. Check Device Locale
      // expo-localization returns "en-US", "vi-VN" etc.
      const deviceLang = Localization.getLocales()[0].languageCode;
      
      // Supported languages
      if (deviceLang && ['en', 'vi', 'ja'].includes(deviceLang)) {
        // Map 'ja' to 'jp' if needed, or keep 'ja'
        return callback(deviceLang === 'ja' ? 'jp' : deviceLang);
      }
      
      return callback('en'); // Default fallback
    } catch (error) {
      console.log('Error reading language', error);
      callback('en');
    }
  },
  init: () => {},
  cacheUserLanguage: async (language: string) => {
    try {
      await AsyncStorage.setItem('OtakuX_Language', language);
    } catch (error) {
      console.log('Error saving language', error);
    }
  },
};

i18n
  .use(LANGUAGE_DETECTOR)
  .use(initReactI18next)
  .init({
    resources: LANGUAGES,
    fallbackLng: 'en',
    // @ts-ignore
    compatibilityJSON: 'v3', // Required for Android
    interpolation: {
      escapeValue: false,
    },
    react: {
        useSuspense: false,
    }
  });

export default i18n;
