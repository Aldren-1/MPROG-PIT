import { useQuery } from '@tanstack/react-query';

import { SESSIONS_STALE_TIME_MS } from '@/constants/tutoring';
import { fetchSessions } from '@/services/sessionsApi';

export const SESSIONS_QUERY_KEY = ['sessions'] as const;

export function useSessions() {
  return useQuery({
    queryKey: SESSIONS_QUERY_KEY,
    queryFn: fetchSessions,
    staleTime: SESSIONS_STALE_TIME_MS,
  });
}