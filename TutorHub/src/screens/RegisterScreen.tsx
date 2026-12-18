import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';

import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/constants/theme';
import { useRegister } from '@/hooks/useAuthActions';
import type { AuthStackParamList } from '@/navigation/types';
import { validateEmail, validatePassword, validatePasswordMatch } from '@/utils/validation';

type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: RegisterScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const register = useRegister();

  const handleRegister = () => {
    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);
    const nextConfirmError = validatePasswordMatch(password, confirmPassword);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setConfirmError(nextConfirmError);
    if (nextEmailError || nextPasswordError || nextConfirmError) return;

    register.mutate(
      { email, password },
      {
        onSuccess: ({ needsEmailConfirmation }) => {
          if (!needsEmailConfirmation) return;
          Alert.alert('Check your email', 'Confirm your email address, then log in.');
          navigation.navigate('Login');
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
        <Text style={styles.title}>Create your account</Text>

        <FormField
          label="Email"
          value={email}
          onChangeText={setEmail}
          errorMessage={emailError}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <FormField
          label="Password"
          value={password}
          onChangeText={setPassword}
          errorMessage={passwordError}
          secureTextEntry
          autoCapitalize="none"
        />
        <FormField
          label="Confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          errorMessage={confirmError}
          secureTextEntry
          autoCapitalize="none"
        />

        {register.isError ? <Text style={styles.submitError}>{register.error.message}</Text> : null}

        <PrimaryButton label="Register" onPress={handleRegister} loading={register.isPending} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },a
  content: { padding: 24, gap: 4 },
  title: { fontSize: 26, fontWeight: '800', color: colors.navy, marginBottom: 24 },
  submitError: { color: colors.danger, fontSize: 14, marginBottom: 12 },
});