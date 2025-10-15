import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { logIn } from './auth';
import { Link } from 'expo-router';
import { signInWithGoogle } from './auth';


export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const userCredential = await logIn(email, password);
      console.log('Login successful:', userCredential.user.email);

      await AsyncStorage.setItem('userLoggedIn', 'true');
      const check = await AsyncStorage.getItem('userLoggedIn');
      console.log('Stored login flag:', check); // should log "true"

      setError('');
      router.replace('/home');
    } catch (err: any) {
      console.log('Login failed:', err.message);
      setError(err.message);
    }
  };

  const testAsyncStorage = async () => {
    await AsyncStorage.setItem('userLoggedIn', 'true');
    const value = await AsyncStorage.getItem('userLoggedIn');
    console.log('Manual test value:', value); // should log "true"
  };

  return (
    <View style={styles.container}>
        <Link href="/signup">
  <Text style={{ color: 'blue', marginTop: 20 }}>Don't have an account? Sign up</Text>
</Link>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
<Button title="Sign In with Google" onPress={signInWithGoogle} />

      <Button title="Log In" onPress={handleLogin} />
      <View style={{ marginTop: 10 }} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 8,
    borderRadius: 4,
    borderColor: '#ccc',
  },
  error: { color: 'red', marginTop: 10, textAlign: 'center' },
});
