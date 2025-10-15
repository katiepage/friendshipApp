import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function IndexScreen() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkLogin = async () => {
      const loggedIn = await AsyncStorage.getItem('userLoggedIn');
      console.log('Login flag on index:', loggedIn);

      setTimeout(() => {
        if (loggedIn === 'true') {
          router.replace('/home');
        } else {
          router.replace('/login');
        }
      }, 0);
    };

    checkLogin();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
      <Text>Checking login status…</Text>
    </View>
  );
}
