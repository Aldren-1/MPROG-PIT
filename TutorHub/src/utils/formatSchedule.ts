import type { TutorSession } from '@/types/tutoring';

export function formatSchedule(session: TutorSession): string {
  return `${session.day} ${session.start_time}–${session.end_time}`;
}