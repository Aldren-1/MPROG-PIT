import { useMemo } from 'react';

import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { Booking, TutorSession } from '@/types/tutoring';
import { pairBookingsWithSessions } from '@/utils/groupBookingsByDay';

const NO_SESSIONS: TutorSession[] = [];
const NO_BOOKINGS: Booking[] = [];

export function useBookingOverview() {
  const sessionsQuery = useSessions();
  const bookingsQuery = useBookings();

  const sessions = sessionsQuery.data ?? NO_SESSIONS;
  const bookings = bookingsQuery.data ?? NO_BOOKINGS;

  const bookedEntries = useMemo(
    () => pairBookingsWithSessions(bookings, sessions),
    [bookings, sessions],
  );
  const bookedSessions = useMemo(
    () => bookedEntries.map((bookedEntry) => bookedEntry.session),
    [bookedEntries],
  );
  const bookedSessionIds = useMemo(
    () => new Set(bookings.map((booking) => booking.session_id)),
    [bookings],
  );

  return { sessions, bookings, bookedEntries, bookedSessions, bookedSessionIds };
}