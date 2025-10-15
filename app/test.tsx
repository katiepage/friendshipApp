import { useEffect } from 'react';
import { View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TestScreen() {
  useEffect(() => {
    const testStorage = async () => {
      await AsyncStorage.setItem('testKey', 'Hello Teaki!');
      const value = await AsyncStorage.getItem('testKey');
      console.log('AsyncStorage test value:', value); // should log "Hello Teaki!"
    };
    testStorage();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Testing AsyncStorage…</Text>
    </View>
  );
}
