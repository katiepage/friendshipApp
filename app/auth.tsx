import React, { JSX } from 'react';
import { View, Text, Button } from 'react-native';
import { router } from 'expo-router';
import { signInWithGoogle } from '../firebase/authLogic'; // adjust path if needed

export default function AuthScreen(): JSX.Element {
  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      router.replace('/'); // or wherever you want to go after login
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Auth Screen</Text>
      <Button title="Sign in with Google" onPress={handleGoogleLogin} />
    </View>
  );
}
