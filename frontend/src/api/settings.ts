import { apiGet } from './client';
import type { SiteSettings } from '../data/types';

export function fetchPublicSettings(signal?: AbortSignal): Promise<SiteSettings> {
  return apiGet<SiteSettings>('/settings/public', { signal });
}
