import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusView } from '@/components/StatusView';
import { colors } from '@/constants/theme';
import { useBookingOverview } from '@/hooks/useBookingOverview';
import { useCancelBooking } from '@/hooks/useBookingMutations';
import { useSessionCheckIn } from '@/hooks/useSessionCheckIn';
import { useSessionReminder } from '@/hooks/useSessionReminder';
import type { RootStackParamList } from '@/navigation/types';
import type { TutorSession } from '@/types/tutoring';
import { formatSchedule } from '@/utils/formatSchedule';

type SessionDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

const PLACEHOLDER_SESSION: TutorSession = {
  id: -1,
  subject: '',
  tutor: '',
  category: 'Programming',
  description: '',
  day: 'Mon',
  start_time: '00:00',
  end_time: '00:00',
  room: '',
  lat: 0,
  lng: 0,
  seats: 0,
  color: colors.navy,
};

export function SessionDetailsScreen({ route, navigation }: SessionDetailsScreenProps) {
  const { sessionId } = route.params;
  const { sessions, bookings } = useBookingOverview();

  const session = sessions.find((candidate) => candidate.id === sessionId);
  const booking = bookings.find((candidate) => candidate.session_id === sessionId);

  const cancelBooking = useCancelBooking();
  const { handleCheckIn, isCheckingIn } = useSessionCheckIn(session ?? PLACEHOLDER_SESSION, booking);
  const { hasReminder, handleToggleReminder } = useSessionReminder(session ?? PLACEHOLDER_SESSION);

  useLayoutEffect(() => {
    if (session) navigation.setOptions({ title: session.subject });
  }, [navigation, session]);

  if (!session) return <StatusView kind="empty" message="This session could not be found." />;

  const handleConfirmCancel = () => {
    if (!booking) return;

    Alert.alert('Cancel booking?', `You will lose your spot in ${session.subject}.`, [
      { text: 'Keep booking', style: 'cancel' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: () => cancelBooking.mutate(booking.id),
      },
    ]);
  };

  const renderActions = () => {
    if (!booking) {
      return (
        <PrimaryButton
          label="Book this session"
          onPress={() => navigation.navigate('BookSession', { sessionId })}
        />
      );
    }

    return (
      <View style={styles.actions}>
        {booking.checked_in ? (
          <View style={styles.checkedInBadge}>
            <Text style={styles.checkedInText}>Checked in</Text>
          </View>
        ) : (
          <PrimaryButton label="Check in" onPress={handleCheckIn} loading={isCheckingIn} />
        )}
        <PrimaryButton
          label={hasReminder ? 'Cancel reminder' : 'Remind me'}
          variant="secondary"
          onPress={handleToggleReminder}
        />
        <PrimaryButton
          label="Cancel booking"
          variant="danger"
          onPress={handleConfirmCancel}
          loading={cancelBooking.isPending}
        />
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.banner, { backgroundColor: session.color }]}>
        <Text style={styles.bannerInitial}>{session.subject.charAt(0)}</Text>
      </View>

      <Text style={styles.subject}>{session.subject}</Text>
      <Text style={styles.meta}>
        {session.category} · with {session.tutor}
      </Text>

      <View style={styles.infoBlock}>
        <Text style={styles.infoLabel}>Schedule</Text>
        <Text style={styles.infoValue}>{formatSchedule(session)}</Text>
        <Text style={styles.infoLabel}>Room</Text>
        <Text style={styles.infoValue}>{session.room}</Text>
        <Text style={styles.infoLabel}>Seats</Text>
        <Text style={styles.infoValue}>{session.seats}</Text>
      </View>

      <Text style={styles.description}>{session.description}</Text>

      {renderActions()}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 8 },
  banner: {
    height: 120,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  bannerInitial: { fontSize: 56, fontWeight: '800', color: colors.white },
  subject: { fontSize: 24, fontWeight: '800', color: colors.textPrimary },
  meta: { fontSize: 15, color: colors.textMuted },
  infoBlock: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    marginVertical: 8,
  },
  infoLabel: { fontSize: 12, color: colors.textMuted, marginTop: 6 },
  infoValue: { fontSize: 16, color: colors.textPrimary, fontWeight: '600' },
  description: { fontSize: 16, lineHeight: 22, color: colors.textPrimary, marginBottom: 12 },
  actions: { gap: 10 },
  checkedInBadge: {
    backgroundColor: colors.success,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  checkedInText: { color: colors.white, fontSize: 16, fontWeight: '700' },
});