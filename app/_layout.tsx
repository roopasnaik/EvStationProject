import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';
import { ClerkProvider, ClerkLoaded } from '@clerk/clerk-expo'
import * as Location from 'expo-location';
import {UserLocationContext }from './Context/UserLocationContext'
import {SelectMarkerContext} from './Context/SelecteMarkerContext'
import { useColorScheme } from '@/hooks/useColorScheme';
import { tokenCache } from '@/cache';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [location, setLocation] = useState<Location.LocationObject['coords']  | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedMarker,setSelectedMarker]=useState([]);
  useEffect(() => {
    async function getCurrentLocation() {
      
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location.coords);
      console.log(location);
    }

    getCurrentLocation();
  }, []);

  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });
  useFonts({
    'outfit':require('./../assets/fonts/Outfit-Regular.ttf'),
    'outfit-medium':require('./../assets/fonts/Outfit-Medium.ttf'),
    'outfit-bold':require('./../assets/fonts/Outfit-Bold.ttf')
  })
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }
  const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY
  if (!publishableKey) {
    throw new Error(
      'Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env',
    )
  }
  
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
        <UserLocationContext.Provider value={{location,setLocation}}>
          <SelectMarkerContext.Provider value={{selectedMarker,setSelectedMarker}}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name='index'/>
        <Stack.Screen name='login/index'
         options={{
          headerShown: false,
         }}
        />
        <Stack.Screen name='Home/EvstationByCategory' />
      </Stack>
      
      <StatusBar style="auto" />
      </SelectMarkerContext.Provider>
      </UserLocationContext.Provider>
      </ClerkProvider>
    </ThemeProvider>
  );
}
