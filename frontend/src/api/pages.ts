import { apiGet } from './client';
import type { PageRecord, PagedResult } from '../data/types';

export function fetchPage(slug: string, signal?: AbortSignal): Promise<PageRecord> {
  return apiGet<PageRecord>(`/pages/${encodeURIComponent(slug)}`, { signal });
}

export function fetchPages(signal?: AbortSignal): Promise<PagedResult<PageRecord>> {
  return apiGet<PagedResult<PageRecord>>('/pages', { signal });
}
