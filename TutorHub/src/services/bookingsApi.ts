import { supabase } from '@/services/supabase';
import type { Booking, NewBooking } from '@/types/tutoring';

const UNIQUE_VIOLATION_CODE = '23505';

export class DuplicateBookingError extends Error {
  constructor() {
    super('You already booked this session.');
    this.name = 'DuplicateBookingError';
  }
}

export async function fetchBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Booking[];
}

export async function createBooking({ sessionId, studentId, topic }: NewBooking): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .insert({ session_id: sessionId, student_id: studentId, topic });

  if (error?.code === UNIQUE_VIOLATION_CODE) throw new DuplicateBookingError();
  if (error) throw new Error(error.message);
}

export async function cancelBooking(bookingId: number): Promise<void> {
  const { error } = await supabase.from('bookings').delete().eq('id', bookingId);
  if (error) throw new Error(error.message);
}

export async function markBookingCheckedIn(bookingId: number): Promise<void> {
  const { error } = await supabase.from('bookings').update({ checked_in: true }).eq('id', bookingId);
  if (error) throw new Error(error.message);
}