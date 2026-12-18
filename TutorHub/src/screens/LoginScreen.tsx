import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';

import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { colors } from '@/constants/theme';
import { useSignIn } from '@/hooks/useAuthActions';
import type { AuthStackParamList } from '@/navigation/types';
import { validateEmail, validatePassword } from '@/utils/validation';

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const signIn = useSignIn();

  const handleLogin = () => {
    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    if (nextEmailError || nextPasswordError) return;

    signIn.mutate({ email, password });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Log in to book peer tutoring sessions.</Text>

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

        {signIn.isError ? <Text style={styles.submitError}>{signIn.error.message}</Text> : null}

        <PrimaryButton label="Log in" onPress={handleLogin} loading={signIn.isPending} />
        <PrimaryButton
          label="Create an account"
          variant="secondary"
          onPress={() => navigation.navigate('Register')}
          disabled={signIn.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, gap: 4 },
  title: { fontSize: 26, fontWeight: '800', color: colors.navy },
  subtitle: { fontSize: 15, color: colors.textMuted, marginBottom: 24 },
  submitError: { color: colors.danger, fontSize: 14, marginBottom: 12 },
});