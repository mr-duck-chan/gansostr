import { useEffect, useState } from 'react';

type Language = 'es' | 'en';
const key = 'portfolio-language';

function savedLanguage() {
  try {
    const value = localStorage.getItem(key);
    if (value === 'es' || value === 'en') return value;
  } catch {
    // Private browsing can disable storage.
  }
}

const spanish = (es: string) => es;
const english = (_es: string, en: string) => en;

export function useLanguage() {
  const [choice, setChoice] = useState<Language | undefined>(savedLanguage);
  const [detected, setDetected] = useState<Language>(
    /^es(-|$)/i.test(navigator.language) ? 'es' : 'en'
  );
  const language = choice ?? detected;

  useEffect(() => {
    if (choice || !import.meta.env.PROD) return;
    const controller = new AbortController();
    fetch('/api/language', { signal: controller.signal })
      .then(response => response.headers.get('content-type')?.includes('application/json') && response.json())
      .then(value => {
        if (value === 'es' || value === 'en') setDetected(value);
      })
      .catch(() => { /* Keep the browser language when geolocation is unavailable. */ });
    return () => controller.abort();
  }, [choice]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === 'es' ? 'Carlos Huanca · Portafolio' : 'Carlos Huanca · Portfolio';
  }, [language]);

  function selectLanguage(value: Language) {
    setChoice(value);
    try {
      localStorage.setItem(key, value);
    } catch {
      // The selection still applies for this visit.
    }
  }

  return {
    language, selectLanguage,
    t: language === 'es' ? spanish : english,
    cv: language === 'es' ? '/CV_DEV_A.pdf' : '/cv_sd_eng.pdf',
  };
}
