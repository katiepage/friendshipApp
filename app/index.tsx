import { Text, View } from 'react-native';
import { useEffect } from 'react';
import { firebaseApp } from '../firebaseConfig';
import { getApps } from 'firebase/app';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp } from 'firebase/app';
export default function HomeScreen() {
useEffect(() => {
  console.log('Firebase initialized:', !!firebaseApp.name);

  AsyncStorage.setItem('testKey', 'Hello Teaki!');
  AsyncStorage.getItem('testKey').then(value => {
    console.log('AsyncStorage test value:', value);
  });
}, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Welcome to FriendshipApp 👋</Text>
    </View>
  );
}
