import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const checkUserStatus = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      // Temporarily forcing it to login to see if the loop breaks safely
      router.replace('/(auth)/login');
    };
    checkUserStatus();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F172A' }}>
      <ActivityIndicator size="large" color="#38BDF8" />
    </View>
  );
}