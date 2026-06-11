import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Dumbbell, Eye, EyeOff } from 'lucide-react-native';
import { useAuth } from '@/lib/AuthContext';

type Mode = 'signin' | 'signup';

function Field({
  label,
  optional,
  value,
  onChange,
  placeholder,
  secure,
  keyboardType,
}: {
  label: string;
  optional?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  secure?: boolean;
  keyboardType?: 'default' | 'email-address';
}) {
  const [hidden, setHidden] = useState(true);

  return (
    <View>
      {/* Label row */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 6 }}>
        <Text
          style={{
            fontSize: 11,
            fontWeight: '800',
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            color: 'rgba(0,0,0,0.4)',
          }}
        >
          {label}
        </Text>
        {optional && (
          <Text
            style={{
              fontSize: 11,
              fontWeight: '600',
              color: 'rgba(0,0,0,0.25)',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}
          >
            · Optional
          </Text>
        )}
      </View>

      {/* Input */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#ffffff',
          borderRadius: 16,
          height: 56,
          paddingHorizontal: 20,
        }}
      >
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor="#a5a5a8"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="off"
          textContentType={secure ? 'oneTimeCode' : 'none'}
          secureTextEntry={secure ? hidden : false}
          keyboardType={keyboardType ?? 'default'}
          style={{ flex: 1, fontSize: 16, fontWeight: '600', color: '#111111' }}
        />
        {secure && (
          <Pressable onPress={() => setHidden((h) => !h)} hitSlop={10}>
            {hidden
              ? <EyeOff color="#a5a5a8" size={20} />
              : <Eye color="#a5a5a8" size={20} />}
          </Pressable>
        )}
      </View>
    </View>
  );
}

export default function AuthScreen() {
  const insets = useSafeAreaInsets();
  const { signIn, signUp } = useAuth();

  const [mode, setMode] = useState<Mode>('signin');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function resetForm() {
    setUsername('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
  }

  async function handleSubmit() {
    setError('');

    if (!username.trim()) { setError('Username is required'); return; }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (mode === 'signup') {
      if (password !== confirmPassword) { setError('Passwords do not match'); return; }
      // Validate email format if provided
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError('Please enter a valid email address');
        return;
      }
    }

    setLoading(true);
    try {
      const err =
        mode === 'signup'
          ? await signUp(username.trim(), password, email.trim() || undefined)
          : await signIn(username.trim(), password);
      if (err) setError(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#f4f5f7' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          paddingHorizontal: 24,
          paddingTop: insets.top + 48,
          paddingBottom: insets.bottom + 40,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <View
            style={{
              width: 80, height: 80, borderRadius: 28,
              backgroundColor: '#ff7a30',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Dumbbell color="#ffffff" size={36} />
          </View>
          <Text style={{ marginTop: 20, fontSize: 32, fontWeight: '900', color: '#111111' }}>
            Gym Tracker
          </Text>
          <Text style={{ marginTop: 6, fontSize: 14, fontWeight: '600', color: 'rgba(0,0,0,0.45)' }}>
            {mode === 'signin' ? 'Welcome back 👋' : 'Create your account'}
          </Text>
        </View>

        {/* Form fields */}
        <View style={{ gap: 14 }}>
          <Field
            label="Username"
            value={username}
            onChange={setUsername}
            placeholder="e.g. hurraychak"
          />

          {mode === 'signup' && (
            <Field
              label="Email"
              optional
              value={email}
              onChange={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
            />
          )}

          {mode === 'signin' && (
            // On sign-in, username field doubles as the identifier
            // No email field needed
            null
          )}

          <Field
            label="Password"
            value={password}
            onChange={setPassword}
            placeholder="min 6 characters"
            secure
          />

          {mode === 'signup' && (
            <Field
              label="Confirm Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder="re-enter your password"
              secure
            />
          )}

          {/* Error banner */}
          {error ? (
            <View
              style={{
                backgroundColor: '#fff1f1',
                borderRadius: 14,
                paddingHorizontal: 16,
                paddingVertical: 12,
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#e03131' }}>
                {error}
              </Text>
            </View>
          ) : null}

          {/* Submit button */}
          <Pressable
            onPress={handleSubmit}
            disabled={loading}
            style={{
              height: 56, borderRadius: 16,
              backgroundColor: '#ff7a30',
              alignItems: 'center', justifyContent: 'center',
              marginTop: 4, opacity: loading ? 0.6 : 1,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '900', color: '#ffffff' }}>
              {loading
                ? 'Please wait…'
                : mode === 'signin' ? 'Sign in' : 'Create account'}
            </Text>
          </Pressable>
        </View>

        {/* Toggle sign-in / sign-up */}
        <Pressable
          onPress={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); resetForm(); }}
          style={{ marginTop: 28, alignItems: 'center' }}
        >
          <Text style={{ fontSize: 14, fontWeight: '600', color: 'rgba(0,0,0,0.45)' }}>
            {mode === 'signin' ? "Don't have an account?  " : 'Already have an account?  '}
            <Text style={{ fontWeight: '900', color: '#ff7a30' }}>
              {mode === 'signin' ? 'Sign up' : 'Sign in'}
            </Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
