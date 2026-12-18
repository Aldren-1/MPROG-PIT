import type { CategoryFilter, TutorSession } from '@/types/tutoring';

export function filterSessions(
  sessions: readonly TutorSession[],
  query: string,
  category: CategoryFilter,
): TutorSession[] {
  const normalizedQuery = query.trim().toLowerCase();

  return sessions.filter((session) => {
    if (category !== 'All' && session.category !== category) return false;
    if (normalizedQuery === '') return true;

    const matchesSubject = session.subject.toLowerCase().includes(normalizedQuery);
    const matchesTutor = session.tutor.toLowerCase().includes(normalizedQuery);
    return matchesSubject || matchesTutor;
  });
}