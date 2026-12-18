import { buildTutorSession, calculusSession, dataStructuresSession } from '@/testing/tutorSessionFixtures';
import { hasConflict } from '@/utils/hasConflict';

describe('hasConflict', () => {
  it('returns the booked session when the times overlap on the same day', () => {
    expect(hasConflict(calculusSession, [dataStructuresSession])).toBe(dataStructuresSession);
  });

  it('does not treat sessions that only touch as a conflict', () => {
    const earlierSession = buildTutorSession({ id: 10, day: 'Tue', start_time: '13:00', end_time: '14:30' });
    const laterSession = buildTutorSession({ id: 11, day: 'Tue', start_time: '14:30', end_time: '16:00' });

    expect(hasConflict(laterSession, [earlierSession])).toBeNull();
  });

  it('ignores sessions on a different day', () => {
    const fridaySession = buildTutorSession({ id: 12, day: 'Fri' });

    expect(hasConflict(fridaySession, [dataStructuresSession])).toBeNull();
  });

  it('returns null when nothing is booked', () => {
    expect(hasConflict(calculusSession, [])).toBeNull();
  });
});