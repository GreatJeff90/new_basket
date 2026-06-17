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
} from 'react-native';
import { useRouter } from 'expo-router';

const CORAL = '#e8623a';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleReset = () => {
    if (!email) return;
    // TODO: call password reset API
    
    // REMOVED '(auth)' from the path as group folders are omitted in Expo Router paths
    router.push('/reset-success');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={CORAL} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Background blobs */}
        <View style={styles.blobsContainer}>
          <View style={[styles.blob, { width: 120, height: 120, top: -30, left: -20 }]} />
          <View style={[styles.blob, { width: 70, height: 70, top: 20, right: 0 }]} />
        </View>

        <View style={styles.content}>
          {/* Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Forgot Password</Text>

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

            <TouchableOpacity
              style={[styles.primaryBtn, !email && styles.primaryBtnDisabled]}
              onPress={handleReset}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Reset Password</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  blobsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: '#f4a98a',
    opacity: 0.45,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: CORAL,
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 50,
    paddingVertical: 13,
    paddingHorizontal: 18,
    fontSize: 14,
    color: '#333',
    marginBottom: 14,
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
});