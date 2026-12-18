import { Alert, Linking } from 'react-native';

export function alertPermissionProblem(featureLabel: string, outcome: 'denied' | 'blocked'): void {
  const title = `${featureLabel} permission needed`;

  if (outcome === 'blocked') {
    Alert.alert(title, 'This permission is turned off. You can allow it in Settings.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Open Settings',
        onPress: () => {
          void Linking.openSettings();
        },
      },
    ]);
    return;
  }

  Alert.alert(title, 'TutorHub needs this permission for the feature. Tap the button again to allow it.');
}