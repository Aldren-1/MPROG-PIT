import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';

export function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>TutorHub</Text>
      <ActivityIndicator color={colors.white} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: colors.navy,
  },
  brand: { fontSize: 32, fontWeight: '800', color: colors.white },
});