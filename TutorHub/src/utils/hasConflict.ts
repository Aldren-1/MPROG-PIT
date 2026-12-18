import type { TutorSession } from '@/types/tutoring';

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function hasConflict(
  candidate: TutorSession,
  bookedSessions: readonly TutorSession[],
): TutorSession | null {
  const candidateStart = toMinutes(candidate.start_time);
  const candidateEnd = toMinutes(candidate.end_time);

  for (const bookedSession of bookedSessions) {
    if (bookedSession.id === candidate.id) continue;
    if (bookedSession.day !== candidate.day) continue;

    const startsBeforeBookedEnds = candidateStart < toMinutes(bookedSession.end_time);
    const endsAfterBookedStarts = candidateEnd > toMinutes(bookedSession.start_time);
    if (startsBeforeBookedEnds && endsAfterBookedStarts) return bookedSession;
  }

  return null;
}

export function findConflictingSessionIds(
  sessions: readonly TutorSession[],
  bookedSessions: readonly TutorSession[],
): Set<number> {
  const conflictingSessionIds = new Set<number>();

  for (const session of sessions) {
    if (hasConflict(session, bookedSessions) !== null) {
      conflictingSessionIds.add(session.id);
    }
  }

  return conflictingSessionIds;
}