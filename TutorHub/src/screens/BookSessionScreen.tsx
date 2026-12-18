import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';

import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { StatusView } from '@/components/StatusView';
import { colors } from '@/constants/theme';
import { useBookingOverview } from '@/hooks/useBookingOverview';
import { useBookSession } from '@/hooks/useBookingMutations';
import type { RootStackParamList } from '@/navigation/types';
import { DuplicateBookingError } from '@/services/bookingsApi';
import { formatSchedule } from '@/utils/formatSchedule';
import { hasConflict } from '@/utils/hasConflict';
import { validateStudentId, validateTopic } from '@/utils/validation';

type BookSessionScreenProps = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

const GENERIC_BOOKING_ERROR = 'We could not complete the booking. Please try again.';

function toBookingErrorMessage(error: Error): string {
  if (error instanceof DuplicateBookingError) return error.message;
  return GENERIC_BOOKING_ERROR;
}

export function BookSessionScreen({ route, navigation }: BookSessionScreenProps) {
  const { sessionId } = route.params;
  const { sessions, bookedSessions } = useBookingOverview();
  const bookSession = useBookSession();

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [studentIdError, setStudentIdError] = useState<string | null>(null);
  const [topicError, setTopicError] = useState<string | null>(null);

  const session = sessions.find((candidate) => candidate.id === sessionId);
  if (!session) return <StatusView kind="empty" message="This session could not be found." />;

  const conflictingSession = hasConflict(session, bookedSessions);

  const handleConfirmBooking = () => {
    const nextStudentIdError = validateStudentId(studentId);
    const nextTopicError = validateTopic(topic);
    setStudentIdError(nextStudentIdError);
    setTopicError(nextTopicError);
    if (nextStudentIdError || nextTopicError) return;

    bookSession.mutate(
      { sessionId, studentId, topic: topic.trim() },
      {
        onSuccess: () => {
          Alert.alert('Booked', `You are booked for ${session.subject}.`);
          navigation.goBack();
        },
      },
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.subject}>{session.subject}</Text>
        <Text style={styles.meta}>
          {formatSchedule(session)} · {session.room}
        </Text>

        {conflictingSession ? (
          <View style={styles.conflictBanner}>
            <Text style={styles.conflictText}>
              Schedule conflict: you already booked {conflictingSession.subject} on{' '}
              {formatSchedule(conflictingSession)}.
            </Text>
          </View>
        ) : null}

        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          errorMessage={studentIdError}
          keyboardType="number-pad"
          maxLength={10}
          placeholder="10 digits"
        />
        <FormField
          label="Topic"
          value={topic}
          onChangeText={setTopic}
          errorMessage={topicError}
          placeholder="What do you want to cover?"
        />

        {bookSession.isError ? (
          <Text style={styles.submitError}>{toBookingErrorMessage(bookSession.error)}</Text>
        ) : null}

        <PrimaryButton
          label={conflictingSession ? 'Book anyway' : 'Confirm booking'}
          onPress={handleConfirmBooking}
          loading={bookSession.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 4 },
  subject: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
  meta: { fontSize: 15, color: colors.textMuted, marginBottom: 16 },
  conflictBanner: {
    backgroundColor: colors.warningBackground,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  conflictText: { color: colors.warningText, fontSize: 14, lineHeight: 20 },
  submitError: { color: colors.danger, fontSize: 14, marginBottom: 12 },
});