import { useQuery } from '@tanstack/react-query';

import { SESSIONS_STALE_TIME_MS } from '@/constants/tutoring';
import { fetchBookings } from '@/services/bookingsApi';

export const BOOKINGS_QUERY_KEY = ['bookings'] as const;

export function useBookings() {
  return useQuery({
    queryKey: BOOKINGS_QUERY_KEY,
    queryFn: fetchBookings,
    staleTime: SESSIONS_STALE_TIME_MS,
  });
}