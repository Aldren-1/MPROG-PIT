import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/constants/theme';

type StatusViewProps = {
  kind: 'loading' | 'error' | 'empty';
  message?: string;
  onRetry?: () => void;
};

export function StatusView({ kind, message, onRetry }: StatusViewProps) {
  if (kind === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.navy} />
      </View>
    );
  }

  if (kind === 'error') {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>{message ?? 'Something went wrong.'}</Text>
        {onRetry ? <PrimaryButton label="Retry" onPress={onRetry} /> : null}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message ?? 'Nothing to show yet.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
    backgroundColor: colors.background,
  },
  message: { fontSize: 16, color: colors.textMuted, textAlign: 'center' },
});