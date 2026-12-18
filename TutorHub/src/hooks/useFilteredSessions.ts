import { useMemo } from 'react';

import { useFilterStore } from '@/store/useFilterStore';
import type { TutorSession } from '@/types/tutoring';
import { filterSessions } from '@/utils/filterSessions';

export function useFilteredSessions(sessions: readonly TutorSession[]): TutorSession[] {
  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);

  return useMemo(() => filterSessions(sessions, query, category), [sessions, query, category]);
}