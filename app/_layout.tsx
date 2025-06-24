import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { BMIProvider } from '@/utils/bmi-context'


// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={DefaultTheme}>
      <BMIProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="sign-up" options={{ headerShown: false }}  />
          <Stack.Screen name="sign-in" options={{ headerShown: false }}  />
          <Stack.Screen name="verify-otp" options={{ headerShown: false }}  />
          <Stack.Screen name="create-password" options={{ headerShown: false }}  />
          <Stack.Screen name="edit-profile" options={{ headerShown: false }}  />
          <Stack.Screen name="history" options={{ headerShown: false }}  />
          <Stack.Screen name="(bottom-tabs)" options={{ headerShown: false }}  />
          <Stack.Screen name="reset-password" options={{ headerShown: false }}  />
          <Stack.Screen name="admin-sign-in" options={{ headerShown: false }}  />
          <Stack.Screen name="users-list" options={{ headerShown: false }}  />
        </Stack>
        <StatusBar style="light" />
      </BMIProvider>
    </ThemeProvider>
  );
}
