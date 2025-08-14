import { Stack, Redirect } from 'expo-router';
export default function Root() {
  return (
    <>
      <Redirect href="/chat" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
