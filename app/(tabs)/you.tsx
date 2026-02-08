import { useEffect, useMemo, useState } from 'react';
import { Stack } from 'expo-router';
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from 'react-native';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import type { Session } from '@supabase/supabase-js';

import { Container } from '@/components/Container';
import { supabase } from '@/utils/supabase';

WebBrowser.maybeCompleteAuthSession();

export default function You() {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const redirectUrl = useMemo(() => Linking.createURL('auth/callback'), []);

  useEffect(() => {
    let isMounted = true;

    const loadSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (!isMounted) return;
      if (error) {
        setErrorMessage(error.message);
      }
      setSession(data.session ?? null);
      setIsLoading(false);
    };

    loadSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleEmailAuth = async () => {
    setErrorMessage(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage('Email and password are required.');
      return;
    }

    setIsSubmitting(true);
    const response = isSignUp
      ? await supabase.auth.signUp({ email: trimmedEmail, password })
      : await supabase.auth.signInWithPassword({ email: trimmedEmail, password });

    if (response.error) {
      setErrorMessage(response.error.message);
    } else if (isSignUp && !response.data.session) {
      setInfoMessage('Check your email to confirm your account.');
    }

    setIsSubmitting(false);
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage(null);
    setInfoMessage(null);
    setIsSubmitting(true);

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl,
        skipBrowserRedirect: true,
      },
    });

    if (error) {
      setErrorMessage(error.message);
      setIsSubmitting(false);
      return;
    }

    if (!data?.url) {
      setErrorMessage('Unable to start Google sign-in.');
      setIsSubmitting(false);
      return;
    }

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);
    if (result.type === 'success' && result.url) {
      const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(result.url);
      if (exchangeError) {
        setErrorMessage(exchangeError.message);
      }
    } else if (result.type !== 'dismiss') {
      setErrorMessage('Google sign-in was canceled.');
    }

    setIsSubmitting(false);
  };

  const handleSignOut = async () => {
    setIsSubmitting(true);
    setErrorMessage(null);
    await supabase.auth.signOut();
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <View className={styles.container}>
        <Stack.Screen options={{ title: 'You' }} />
        <Container>
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator />
          </View>
        </Container>
      </View>
    );
  }

  return (
    <View className={styles.container}>
      <Stack.Screen options={{ title: 'You' }} />
      <Container>
        {session ? (
          <View className="flex-1 gap-6">
            <View className="rounded-2xl border border-gray-200 p-4">
              <Text className="text-lg font-semibold text-gray-900">You</Text>
              <Text className="mt-2 text-gray-600">
                You content coming soon. You are signed in as {session.user.email ?? 'your account'}.
              </Text>
            </View>
            <TouchableOpacity
              className={`${styles.primaryButton} ${isSubmitting ? 'opacity-60' : ''}`}
              disabled={isSubmitting}
              onPress={handleSignOut}>
              <Text className={styles.primaryButtonText}>Sign out</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="flex-1 gap-6">
            <View>
              <Text className={styles.title}>{isSignUp ? 'Create account' : 'Welcome back'}</Text>
              <Text className={styles.subtitle}>
                {isSignUp ? 'Sign up to get started.' : 'Sign in to continue.'}
              </Text>
            </View>

            <View className="gap-4">
              <TextInput
                className={styles.input}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                placeholder="Email"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
              />
              <TextInput
                className={styles.input}
                autoCapitalize="none"
                placeholder="Password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            {errorMessage ? <Text className={styles.errorText}>{errorMessage}</Text> : null}
            {infoMessage ? <Text className={styles.infoText}>{infoMessage}</Text> : null}

            <TouchableOpacity
              className={`${styles.primaryButton} ${isSubmitting ? 'opacity-60' : ''}`}
              disabled={isSubmitting}
              onPress={handleEmailAuth}>
              <Text className={styles.primaryButtonText}>
                {isSubmitting ? 'Please wait...' : isSignUp ? 'Sign up' : 'Sign in'}
              </Text>
            </TouchableOpacity>

            <View className="items-center">
              <Text className="text-sm text-gray-500">or</Text>
            </View>

            <TouchableOpacity
              className={`${styles.secondaryButton} ${isSubmitting ? 'opacity-60' : ''}`}
              disabled={isSubmitting}
              onPress={handleGoogleSignIn}>
              <Text className={styles.secondaryButtonText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="items-center"
              disabled={isSubmitting}
              onPress={() => setIsSignUp((prev) => !prev)}>
              <Text className="text-sm text-indigo-600">
                {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </Container>
    </View>
  );
}

const styles = {
  container: 'flex flex-1 bg-white',
  title: 'text-2xl font-semibold text-gray-900',
  subtitle: 'mt-2 text-sm text-gray-500',
  input: 'rounded-2xl border border-gray-200 px-4 py-3 text-base text-gray-900',
  primaryButton: 'items-center rounded-2xl bg-indigo-600 py-3',
  primaryButtonText: 'text-base font-semibold text-white',
  secondaryButton: 'items-center rounded-2xl border border-gray-300 py-3',
  secondaryButtonText: 'text-base font-semibold text-gray-800',
  errorText: 'text-sm text-red-500',
  infoText: 'text-sm text-emerald-600',
};
