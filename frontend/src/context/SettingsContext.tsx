import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { fetchPublicSettings } from '../api/settings';
import type { SiteSettings } from '../data/types';

interface SettingsContextValue {
  settings: SiteSettings;
  loading: boolean;
}

const SettingsContext = createContext<SettingsContextValue>({ settings: {}, loading: true });

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublicSettings(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setSettings(data || {});
      })
      .catch(() => {
        // The site still renders with sensible defaults if settings are unavailable.
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading }}>{children}</SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
