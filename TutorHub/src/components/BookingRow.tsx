import { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import type { BookedSession } from '@/utils/groupBookingsByDay';

type BookingRowProps = {
  bookedSession: BookedSession;
  onPress: (sessionId: number) => void;
};

function BookingRowComponent({ bookedSession, onPress }: BookingRowProps) {
  const { booking, session } = bookedSession;
  const handlePress = useCallback(() => onPress(session.id), [onPress, session.id]);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={handlePress}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={[styles.colorBar, { backgroundColor: session.color }]} />
      <View style={styles.details}>
        <Text style={styles.subject}>{session.subject}</Text>
        <Text style={styles.meta}>
          {session.start_time}–{session.end_time} · {session.room}
        </Text>
        <Text style={styles.meta}>Topic: {booking.topic}</Text>
      </View>
      {booking.checked_in ? (
        <View style={styles.checkedInBadge}>
          <Text style={styles.checkedInText}>Checked in</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

export const BookingRow = memo(BookingRowComponent);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    overflow: 'hidden',
  },
  rowPressed: { opacity: 0.85 },
  colorBar: { width: 6, alignSelf: 'stretch' },
  details: { flex: 1, padding: 12 },
  subject: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  meta: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  checkedInBadge: {
    backgroundColor: colors.success,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginRight: 12,
  },
  checkedInText: { color: colors.white, fontSize: 12, fontWeight: '600' },
});