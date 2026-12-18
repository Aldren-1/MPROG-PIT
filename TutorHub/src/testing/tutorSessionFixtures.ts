import type { TutorSession } from '@/types/tutoring';

export function buildTutorSession(overrides: Partial<TutorSession> = {}): TutorSession {
  return {
    id: 1,
    subject: 'Data Structures',
    tutor: 'Ana Cruz, BSIT 4',
    category: 'Programming',
    description: 'Linked lists, stacks, queues, and trees, with worked exercises.',
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
    room: 'ICT Building, Lab 2',
    lat: 8.4542,
    lng: 124.6319,
    seats: 5,
    color: '#2563EB',
    ...overrides,
  };
}

export const dataStructuresSession = buildTutorSession();

export const calculusSession = buildTutorSession({
  id: 2,
  subject: 'Calculus 1',
  tutor: 'Miguel Santos, BSCE 3',
  category: 'Math',
  start_time: '15:30',
  end_time: '17:00',
  room: 'Science Hall, Room 201',
  color: '#7C3AED',
});

export const technicalWritingSession = buildTutorSession({
  id: 5,
  subject: 'Technical Writing',
  tutor: 'Bea Lim, BSEd 4',
  category: 'Languages',
  day: 'Thu',
  start_time: '16:00',
  end_time: '17:00',
});