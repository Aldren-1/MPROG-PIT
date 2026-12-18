import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ListRenderItemInfo,
} from 'react-native';

import { FilterChip } from '@/components/FilterChip';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { CATEGORIES } from '@/constants/tutoring';
import { colors } from '@/constants/theme';
import { useBookingOverview } from '@/hooks/useBookingOverview';
import { useFilteredSessions } from '@/hooks/useFilteredSessions';
import { useSessions } from '@/hooks/useSessions';
import type { RootStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import type { CategoryFilter, TutorSession } from '@/types/tutoring';
import { findConflictingSessionIds } from '@/utils/hasConflict';

type RootNavigation = NativeStackNavigationProp<RootStackParamList>;

const CATEGORY_OPTIONS: readonly CategoryFilter[] = ['All', ...CATEGORIES];

export function SessionsScreen() {
  const navigation = useNavigation<RootNavigation>();
  const sessionsQuery = useSessions();
  const { sessions, bookedSessions, bookedSessionIds } = useBookingOverview();
  const visibleSessions = useFilteredSessions(sessions);

  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clearFilters = useFilterStore((state) => state.clearFilters);

  const conflictingSessionIds = useMemo(
    () => findConflictingSessionIds(sessions, bookedSessions),
    [sessions, bookedSessions],
  );

  const handleOpenSession = useCallback(
    (sessionId: number) => navigation.navigate('SessionDetails', { sessionId }),
    [navigation],
  );

  const handleRefresh = useCallback(() => {
    void sessionsQuery.refetch();
  }, [sessionsQuery]);

  const renderSession = useCallback(
    ({ item: session }: ListRenderItemInfo<TutorSession>) => (
      <SessionCard
        session={session}
        booked={bookedSessionIds.has(session.id)}
        conflicting={!bookedSessionIds.has(session.id) && conflictingSessionIds.has(session.id)}
        onPress={handleOpenSession}
      />
    ),
    [bookedSessionIds, conflictingSessionIds, handleOpenSession],
  );

  if (sessionsQuery.isPending) return <StatusView kind="loading" />;
  if (sessionsQuery.isError) {
    return (
      <StatusView
        kind="error"
        message="We could not load the tutoring sessions."
        onRetry={handleRefresh}
      />
    );
  }

  const listHeader = (
    <View style={styles.header}>
      <TextInput
        accessibilityLabel="Search sessions"
        value={query}
        onChangeText={setQuery}
        placeholder="Search by subject or tutor"
        placeholderTextColor={colors.textMuted}
        style={styles.searchInput}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        {CATEGORY_OPTIONS.map((option) => (
          <FilterChip
            key={option}
            label={option}
            selected={option === category}
            onPress={() => setCategory(option)}
          />
        ))}
      </ScrollView>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryText}>{visibleSessions.length} sessions</Text>
        <Text accessibilityRole="button" onPress={clearFilters} style={styles.clearText}>
          Clear
        </Text>
      </View>
    </View>
  );

  return (
    <FlatList
      data={visibleSessions}
      keyExtractor={(session) => String(session.id)}
      renderItem={renderSession}
      ListHeaderComponent={listHeader}
      ListEmptyComponent={<Text style={styles.emptyText}>No sessions match your search.</Text>}
      refreshing={sessionsQuery.isRefetching}
      onRefresh={handleRefresh}
      keyboardShouldPersistTaps="handled"
      initialNumToRender={8}
      windowSize={7}
      contentContainerStyle={styles.listContent}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: colors.background },
  listContent: { paddingBottom: 24 },
  header: { padding: 16, gap: 12 },
  searchInput: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.textPrimary,
  },
  chipRow: { paddingVertical: 2 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryText: { fontSize: 14, color: colors.textMuted },
  clearText: { fontSize: 14, fontWeight: '600', color: colors.navy },
  emptyText: { textAlign: 'center', color: colors.textMuted, marginTop: 32, fontSize: 16 },
});