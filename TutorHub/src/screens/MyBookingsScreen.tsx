import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import { SectionList, StyleSheet, Text } from 'react-native';

import { BookingRow } from '@/components/BookingRow';
import { StatusView } from '@/components/StatusView';
import { colors } from '@/constants/theme';
import { useBookingOverview } from '@/hooks/useBookingOverview';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { groupBookingsByDay } from '@/utils/groupBookingsByDay';

type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

export function MyBookingsScreen() {
  const navigation = useNavigation<RootNavigation>();
  const sessionsQuery = useSessions();
  const bookingsQuery = useBookings();
  const { bookedEntries } = useBookingOverview();

  const daySections = useMemo(() => groupBookingsByDay(bookedEntries), [bookedEntries]);

  const handleOpenSession = useCallback(
    (sessionId: number) => navigation.navigate('SessionDetails', { sessionId }),
    [navigation],
  );

  const handleRefresh = useCallback(() => {
    void Promise.all([sessionsQuery.refetch(), bookingsQuery.refetch()]);
  }, [sessionsQuery, bookingsQuery]);

  if (sessionsQuery.isPending || bookingsQuery.isPending) return <StatusView kind="loading" />;
  if (sessionsQuery.isError || bookingsQuery.isError) {
    return (
      <StatusView kind="error" message="We could not load your bookings." onRetry={handleRefresh} />
    );
  }

  return (
    <SectionList
      sections={daySections}
      keyExtractor={(bookedSession) => String(bookedSession.booking.id)}
      renderItem={({ item: bookedSession }) => (
        <BookingRow bookedSession={bookedSession} onPress={handleOpenSession} />
      )}
      renderSectionHeader={({ section }) => <Text style={styles.sectionHeader}>{section.title}</Text>}
      ListEmptyComponent={<Text style={styles.emptyText}>You have no bookings yet.</Text>}
      refreshing={bookingsQuery.isRefetching}
      onRefresh={handleRefresh}
      stickySectionHeadersEnabled={false}
      contentContainerStyle={styles.listContent}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: colors.background },
  listContent: { paddingVertical: 12 },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.navy,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 6,
  },
  emptyText: { textAlign: 'center', color: colors.textMuted, marginTop: 32, fontSize: 16 },
});