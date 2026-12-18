import { WEEKDAYS } from '@/constants/tutoring';
import type { Booking, Day, TutorSession } from '@/types/tutoring';

export type BookedSession = {
  booking: Booking;
  session: TutorSession;
};

export type DaySection = {
  title: Day;
  data: BookedSession[];
};

export function pairBookingsWithSessions(
  bookings: readonly Booking[],
  sessions: readonly TutorSession[],
): BookedSession[] {
  const pairs: BookedSession[] = [];

  for (const booking of bookings) {
    const session = sessions.find((candidate) => candidate.id === booking.session_id);
    if (session) pairs.push({ booking, session });
  }

  return pairs;
}

export function groupBookingsByDay(bookedSessions: readonly BookedSession[]): DaySection[] {
  const sections = WEEKDAYS.map((day) => ({
    title: day,
    data: bookedSessions
      .filter((bookedSession) => bookedSession.session.day === day)
      .sort((first, second) => first.session.start_time.localeCompare(second.session.start_time)),
  }));

  return sections.filter((section) => section.data.length > 0);
}