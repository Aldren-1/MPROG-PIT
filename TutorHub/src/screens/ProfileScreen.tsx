import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useSignOut } from '@/hooks/useAuthActions';
import { useProfilePhoto } from '@/hooks/useProfilePhoto';

export function ProfileScreen() {
  const { session } = useAuth();
  const { photoUri, handleChoosePhoto, handleTakePhoto } = useProfilePhoto();
  const signOut = useSignOut();

  const email = session?.user.email ?? '';

  const renderPhoto = () => {
    if (photoUri) return <Image source={{ uri: photoUri }} style={styles.photo} />;

    return (
      <View style={[styles.photo, styles.photoPlaceholder]}>
        <Text style={styles.photoInitial}>{email.charAt(0).toUpperCase()}</Text>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {renderPhoto()}
      <Text style={styles.email}>{email}</Text>

      <View style={styles.actions}>
        <PrimaryButton label="Choose photo" onPress={handleChoosePhoto} />
        <PrimaryButton label="Take photo" variant="secondary" onPress={handleTakePhoto} />
        <PrimaryButton
          label="Log out"
          variant="danger"
          onPress={() => signOut.mutate()}
          loading={signOut.isPending}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { alignItems: 'center', padding: 24, gap: 12 },
  photo: { width: 128, height: 128, borderRadius: 64 },
  photoPlaceholder: { backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  photoInitial: { fontSize: 48, fontWeight: '800', color: colors.white },
  email: { fontSize: 16, color: colors.textPrimary, marginBottom: 16 },
  actions: { alignSelf: 'stretch', gap: 10 },
});