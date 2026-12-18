import { fireEvent, render, screen } from '@testing-library/react-native';

import { SessionCard } from '@/components/SessionCard';
import { dataStructuresSession } from '@/testing/tutorSessionFixtures';

describe('SessionCard', () => {
  it('shows the subject, the schedule, and the first letter of the subject', async () => {
    await render(<SessionCard session={dataStructuresSession} booked={false} onPress={jest.fn()} />);

    expect(screen.getByText('Data Structures')).toBeTruthy();
    expect(screen.getByText('Programming · Mon 15:00–16:30')).toBeTruthy();
    expect(screen.getByText('D')).toBeTruthy();
  });

  it('shows the Booked badge only for a booked session', async () => {
    const { rerender } = await render(
      <SessionCard session={dataStructuresSession} booked={false} onPress={jest.fn()} />,
    );
    expect(screen.queryByText('Booked')).toBeNull();

    await rerender(<SessionCard session={dataStructuresSession} booked onPress={jest.fn()} />);
    expect(screen.getByText('Booked')).toBeTruthy();
  });

  it('calls onPress with the session id when tapped', async () => {
    const handleOpenSession = jest.fn();
    await render(<SessionCard session={dataStructuresSession} booked={false} onPress={handleOpenSession} />);

    await fireEvent.press(screen.getByText('Data Structures'));

    expect(handleOpenSession).toHaveBeenCalledWith(dataStructuresSession.id);
  });
});