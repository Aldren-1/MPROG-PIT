import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { CHECK_IN_RADIUS_M } from '@/constants/tutoring';
import { useCheckInBooking } from '@/hooks/useBookingMutations';
import { readCurrentPosition } from '@/services/device';
import type { Booking, TutorSession } from '@/types/tutoring';
import { distanceM } from '@/utils/distance';
import { alertPermissionProblem } from '@/utils/permissionAlert';

export function useSessionCheckIn(session: TutorSession, booking: Booking | undefined) {
  const checkInBooking = useCheckInBooking();
  const [isLocating, setIsLocating] = useState(false);

  const handleCheckIn = useCallback(async () => {
    if (!booking) return;

    setIsLocating(true);
    try {
      const position = await readCurrentPosition();

      if (position.status === 'denied' || position.status === 'blocked') {
        alertPermissionProblem('Location', position.status);
        return;
      }
      if (position.status === 'unavailable') {
        Alert.alert('Location unavailable', 'We could not read your position. Try again near a window or outdoors.');
        return;
      }

      const metersFromRoom = distanceM(position.coordinates, {
        latitude: session.lat,
        longitude: session.lng,
      });
      if (metersFromRoom > CHECK_IN_RADIUS_M) {
        Alert.alert(
          'Too far to check in',
          `You are about ${Math.round(metersFromRoom)} m from ${session.room}. Get within ${CHECK_IN_RADIUS_M} m and try again.`,
        );
        return;
      }

      await checkInBooking.mutateAsync(booking.id);
      Alert.alert('Checked in', `You are checked in for ${session.subject}.`);
    } catch {
      Alert.alert('Check-in failed', 'Something went wrong. Please try again.');
    } finally {
      setIsLocating(false);
    }
  }, [booking, session, checkInBooking]);

  return { handleCheckIn, isCheckingIn: isLocating || checkInBooking.isPending };
}