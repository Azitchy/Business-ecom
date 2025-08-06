import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Ecom!</Text>
      <Text style={styles.text}>Your one-stop shop for quality products.</Text>
      <Button title="Go to Landing Page" onPress={() => router.push('/(landing)/index')} />
      <Button title="About Us" onPress={() => router.push('/about-us')} />
      <Button title="Contact Us" onPress={() => router.push('/contact-us')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 16 },
  text: { fontSize: 18, color: '#333', marginBottom: 24 },
});
