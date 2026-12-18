import { calculusSession, dataStructuresSession, technicalWritingSession } from '@/testing/tutorSessionFixtures';
import { filterSessions } from '@/utils/filterSessions';

const allSessions = [dataStructuresSession, calculusSession, technicalWritingSession];

describe('filterSessions', () => {
  it('matches the subject or tutor name without regard to letter case', () => {
    expect(filterSessions(allSessions, 'CALCULUS', 'All')).toEqual([calculusSession]);
    expect(filterSessions(allSessions, 'bea lim', 'All')).toEqual([technicalWritingSession]);
  });

  it('narrows the list by category', () => {
    expect(filterSessions(allSessions, '', 'Math')).toEqual([calculusSession]);
  });

  it('combines the search text with the category', () => {
    expect(filterSessions(allSessions, 'data', 'Math')).toEqual([]);
    expect(filterSessions(allSessions, 'data', 'Programming')).toEqual([dataStructuresSession]);
  });
});