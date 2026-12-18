import { useMutation, useQueryClient } from '@tanstack/react-query';

import { BOOKINGS_QUERY_KEY } from '@/hooks/useBookings';
import { cancelBooking, createBooking, markBookingCheckedIn } from '@/services/bookingsApi';

function useRefreshBookingsOnSuccess() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
}

export function useBookSession() {
  const refreshBookings = useRefreshBookingsOnSuccess();
  return useMutation({ mutationFn: createBooking, onSuccess: refreshBookings });
}

export function useCancelBooking() {
  const refreshBookings = useRefreshBookingsOnSuccess();
  return useMutation({ mutationFn: cancelBooking, onSuccess: refreshBookings });
}

export function useCheckInBooking() {
  const refreshBookings = useRefreshBookingsOnSuccess();
  return useMutation({ mutationFn: markBookingCheckedIn, onSuccess: refreshBookings });
}