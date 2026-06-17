import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import Svg, { Circle, Path } from 'react-native-svg';

const CORAL = '#e8623a';

function CheckIcon() {
  return (
    <Svg width={120} height={120} viewBox="0 0 130 130">
      <Circle cx={65} cy={65} r={62} fill="#3ab56a" />
      <Circle cx={65} cy={65} r={55} fill="#2ea05e" />
      <Path
        d="M35 65 L55 85 L95 45"
        stroke="white"
        strokeWidth={10}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

export default function ResetSuccessScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={CORAL} />

      {/* Back to Login */}
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => router.replace('/(auth)/login')}
      >
        <Feather name="arrow-left" size={16} color="#fff" />
        <Text style={styles.backText}>Back to Login</Text>
      </TouchableOpacity>

      {/* Content */}
      <View style={styles.content}>
        <CheckIcon />
        <Text style={styles.message}>
          Check your mail for the{'\n'}
          <Text style={styles.link} onPress={() => router.replace('/(auth)/login')}>
            reset password
          </Text>{' '}
          link.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CORAL,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  message: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 28,
    marginTop: 28,
  },
  link: {
    textDecorationLine: 'underline',
    color: '#fff',
    fontWeight: '700',
  },
});