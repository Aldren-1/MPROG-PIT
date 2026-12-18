import { useMutation, useQueryClient } from '@tanstack/react-query';

import { registerWithEmail, signInWithEmail, signOutCurrentUser } from '@/services/authApi';

export function useSignIn() {
  return useMutation({ mutationFn: signInWithEmail });
}

export function useRegister() {
  return useMutation({ mutationFn: registerWithEmail });
}

export function useSignOut() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: signOutCurrentUser,
    onSuccess: () => queryClient.clear(),
  });
}