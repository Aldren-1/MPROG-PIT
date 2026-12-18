import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { SessionsScreen } from '@/screens/SessionsScreen';
import { fetchBookings } from '@/services/bookingsApi';
import { fetchSessions } from '@/services/sessionsApi';
import { dataStructuresSession } from '@/testing/tutorSessionFixtures';

jest.mock('@/services/sessionsApi', () => ({ fetchSessions: jest.fn() }));
jest.mock('@/services/bookingsApi', () => ({ fetchBookings: jest.fn() }));
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: jest.fn() }),
}));

const mockedFetchSessions = jest.mocked(fetchSessions);
const mockedFetchBookings = jest.mocked(fetchBookings);

function renderWithQueryClient(screenElement: ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  return render(<QueryClientProvider client={queryClient}>{screenElement}</QueryClientProvider>);
}

describe('SessionsScreen', () => {
  beforeEach(() => {
    mockedFetchBookings.mockResolvedValue([]);
  });

  it('shows the sessions loaded from the service', async () => {
    mockedFetchSessions.mockResolvedValue([dataStructuresSession]);

    await renderWithQueryClient(<SessionsScreen />);

    expect(await screen.findByText('Data Structures')).toBeTruthy();
    expect(screen.getByText('1 sessions')).toBeTruthy();
  });

  it('shows the error view with Retry when the service fails', async () => {
    mockedFetchSessions.mockRejectedValue(new Error('Network request failed'));

    await renderWithQueryClient(<SessionsScreen />);

    expect(await screen.findByText('We could not load the tutoring sessions.')).toBeTruthy();
    expect(screen.getByText('Retry')).toBeTruthy();
  });
});