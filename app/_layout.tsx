import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Wasteless' }} />
      <Stack.Screen name="optimizer" options={{ title: 'Cut Optimizer' }} />
      </Stack>
    </>
  );
}
