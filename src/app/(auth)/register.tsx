import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

const CORAL = '#e8623a';

function GoogleIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <Path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <Path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <Path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </Svg>
  );
}

export default function RegisterScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleRegister = () => {
    if (!agreedToTerms) return;
    // TODO: implement registration
    // router.replace('/(app)/home');
  };

  const handleGoogleLogin = () => {
    // TODO: implement Google OAuth
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={CORAL} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header with blobs */}
          <View style={styles.header}>
            <View style={[styles.blob, { width: 130, height: 130, top: -40, left: -30 }]} />
            <View style={[styles.blob, { width: 80, height: 80, top: 30, right: -10 }]} />
            <Text style={styles.headerTitle}>Create an account</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            {/* Google Sign Up */}
            <TouchableOpacity style={styles.googleBtn} onPress={handleGoogleLogin} activeOpacity={0.8}>
              <GoogleIcon />
              <Text style={styles.googleText}>Sign In with Google</Text>
            </TouchableOpacity>

            <Text style={styles.orText}>or</Text>

            {/* Email */}
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#bbb"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />

            {/* Password */}
            <View style={styles.passwordWrap}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Password"
                placeholderTextColor="#bbb"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoComplete="new-password"
              />
              <TouchableOpacity
                style={styles.eyeBtn}
                onPress={() => setShowPassword((v) => !v)}
              >
                <Feather
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={18}
                  color="#bbb"
                />
              </TouchableOpacity>
            </View>

            {/* Create Account button */}
            <TouchableOpacity
              style={[styles.primaryBtn, !agreedToTerms && styles.primaryBtnDisabled]}
              onPress={handleRegister}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Create account</Text>
            </TouchableOpacity>

            {/* Terms checkbox */}
            <TouchableOpacity
              style={styles.tosRow}
              onPress={() => setAgreedToTerms((v) => !v)}
              activeOpacity={0.8}
            >
              <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
                {agreedToTerms && (
                  <Feather name="check" size={12} color="#fff" />
                )}
              </View>
              <Text style={styles.tosText}>
                I agree to the{' '}
                <Text style={styles.tosLink}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={styles.tosLink}>Privacy Policy</Text>
                {' '}of Basket
              </Text>
            </TouchableOpacity>

            {/* Login link */}
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Text style={styles.footerLink}>Login</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CORAL,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: CORAL,
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 20,
    overflow: 'hidden',
    position: 'relative',
    minHeight: 160,
    justifyContent: 'flex-end',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: '#f4a98a',
    opacity: 0.45,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    zIndex: 1,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 28,
    marginHorizontal: 16,
    marginTop: -16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
    marginBottom: 24,
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: '#e5e5e5',
    borderRadius: 50,
    paddingVertical: 13,
    marginBottom: 16,
  },
  googleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#444',
  },
  orText: {
    textAlign: 'center',
    color: '#bbb',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 50,
    paddingVertical: 13,
    paddingHorizontal: 18,
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  passwordWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 50,
    marginBottom: 14,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 13,
    paddingLeft: 18,
    paddingRight: 48,
    fontSize: 14,
    color: '#333',
  },
  eyeBtn: {
    position: 'absolute',
    right: 14,
    padding: 6,
  },
  primaryBtn: {
    backgroundColor: CORAL,
    borderRadius: 50,
    paddingVertical: 15,
    alignItems: 'center',
  },
  primaryBtnDisabled: {
    opacity: 0.5,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  tosRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 14,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: CORAL,
    borderColor: CORAL,
  },
  tosText: {
    fontSize: 11,
    color: '#aaa',
    lineHeight: 17,
    flex: 1,
  },
  tosLink: {
    color: CORAL,
    fontWeight: '700',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
  },
  footerText: {
    color: '#888',
    fontSize: 13,
    fontWeight: '600',
  },
  footerLink: {
    color: CORAL,
    fontSize: 13,
    fontWeight: '700',
  },
});