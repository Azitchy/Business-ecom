import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="home" options={{ title: 'Home' }} />
      <Stack.Screen name="about-us" options={{ title: 'About Us' }} />
      <Stack.Screen name="contact-us" options={{ title: 'Contact Us' }} />
      <Stack.Screen name="(landing)/index" options={{ title: 'Landing Page' }} />
    </Stack>
  );
}
