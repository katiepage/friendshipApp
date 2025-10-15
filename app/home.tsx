import { View, Text, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { logOut } from '../firebase/auth';

export default function HomeScreen() {
  const router = useRouter();

  const handleLogout = async () => {
    await logOut(); // Firebase sign-out
    await AsyncStorage.removeItem('userLoggedIn'); // Clear flag
    router.replace('/login'); // Redirect
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Welcome to the Home Screen!</Text>
      <Button title="Log Out" onPress={handleLogout} />
    </View>
  );
}
