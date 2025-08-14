import { Stack, Redirect } from 'expo-router';
<<<<<<< HEAD
export default function Root() {
  return (
    <>
=======
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

export default function Root() {
  const scheme = useColorScheme();
  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
>>>>>>> 58490a6 (feat: initial expo-gpt (Expo + Router + Vercel API))
      <Redirect href="/chat" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
