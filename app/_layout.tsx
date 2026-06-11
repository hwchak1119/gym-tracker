import '../src/global.css';
import 'react-native-gesture-handler';

import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { isSupabaseConfigured } from '@/lib/supabase';
import { syncPendingSessions } from '@/repositories/supabaseWorkoutRepository';

/** Redirects to /auth when Supabase is configured and user is not logged in. */
function AuthGate() {
  const { session, loading, userId } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!isSupabaseConfigured) return; // offline mode, skip auth

    const inAuthScreen = segments[0] === 'auth';

    if (!session && !inAuthScreen) {
      router.replace('/auth');
    } else if (session && inAuthScreen) {
      router.replace('/');
      // Sync any queued offline sessions on login
      void syncPendingSessions(userId);
    }
  }, [session, loading, segments, router, userId]);

  return null;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AuthGate />
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="workout" options={{ presentation: 'card' }} />
        <Stack.Screen name="history" options={{ presentation: 'card' }} />
        <Stack.Screen name="auth" options={{ presentation: 'card' }} />
      </Stack>
    </AuthProvider>
  );
}
