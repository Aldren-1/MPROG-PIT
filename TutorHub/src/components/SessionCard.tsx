import { memo, useCallback } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { colors } from '@/constants/theme';
import type { TutorSession } from '@/types/tutoring';
import { formatSchedule } from '@/utils/formatSchedule';

type SessionCardProps = {
  session: TutorSession;
  booked: boolean;
  conflicting?: boolean;
  onPress: (sessionId: number) => void;
};

function SessionCardComponent({ session, booked, conflicting = false, onPress }: SessionCardProps) {
  const handlePress = useCallback(() => onPress(session.id), [onPress, session.id]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${session.subject} with ${session.tutor}`}
      onPress={handlePress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={[styles.initialCircle, { backgroundColor: session.color }]}>
        <Text style={styles.initialText}>{session.subject.charAt(0)}</Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.subject}>{session.subject}</Text>
        <Text style={styles.meta}>
          {session.category} · {formatSchedule(session)}
        </Text>
        <Text numberOfLines={2} style={styles.description}>
          {session.description}
        </Text>

        <View style={styles.badgeRow}>
          {booked ? (
            <View style={[styles.badge, styles.bookedBadge]}>
              <Text style={styles.bookedBadgeText}>Booked</Text>
            </View>
          ) : null}
          {conflicting ? (
            <View style={[styles.badge, styles.conflictBadge]}>
              <Text style={styles.conflictBadgeText}>Conflict</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

export const SessionCard = memo(SessionCardComponent);

const cardShadow = Platform.select<ViewStyle>({
  ios: {
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  android: { elevation: 3 },
  default: {},
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 12,
    ...cardShadow,
  },
  cardPressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  initialCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  initialText: { color: colors.white, fontSize: 22, fontWeight: '700' },
  details: { flex: 1 },
  subject: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  meta: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  description: { fontSize: 14, color: colors.textPrimary, marginTop: 6 },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999 },
  bookedBadge: { backgroundColor: colors.success },
  bookedBadgeText: { color: colors.white, fontSize: 12, fontWeight: '600' },
  conflictBadge: { backgroundColor: colors.warningBackground },
  conflictBadgeText: { color: colors.warningText, fontSize: 12, fontWeight: '600' },
});