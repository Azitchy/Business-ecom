import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ContactUs() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>
      <Text style={styles.text}>Email: support@ecom.com</Text>
      <Text style={styles.text}>Phone: +1 234 567 8900</Text>
      <Text style={styles.text}>Address: 123 Ecom Street, Commerce City, USA</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 16 },
  text: { fontSize: 16, color: '#333', marginBottom: 8 },
});
