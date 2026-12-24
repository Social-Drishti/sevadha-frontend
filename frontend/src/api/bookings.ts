import { apiPost } from './client';
import type { BookingPayload, BookingRecord } from '../data/types';

export function submitBooking(payload: BookingPayload): Promise<BookingRecord> {
  return apiPost<BookingRecord>('/bookings', payload);
}
