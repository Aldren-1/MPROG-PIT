import type { Category, Day } from '@/types/tutoring';

export const CATEGORIES: readonly Category[] = [
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export const WEEKDAYS: readonly Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CHECK_IN_RADIUS_M = 200;
export const REMINDER_DELAY_SECONDS = 5;
export const SESSIONS_STALE_TIME_MS = 60_000;