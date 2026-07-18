import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { firebaseSignIn } from '@/services/firebase';

type AuthState = 'loading' | 'error';

/** Attempts Firebase sign-in on mount; exposes state + a retry trigger. */
export function useAuth() {
  const router = useRouter();
  const [state, setState] = useState<AuthState>('loading');

  const tryAuth = useCallback(() => {
    return Promise.resolve()
      .then(() => setState('loading'))
      .then(firebaseSignIn)
      .then(() => router.replace('/(auth)/pin'))
      .catch(() => setState('error'));
  }, [router]);

  useEffect(function authenticateOnMount() {
    tryAuth();
  }, [tryAuth]);

  return { state, tryAuth };
}
