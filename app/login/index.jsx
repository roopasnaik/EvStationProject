import { View, Text , TouchableOpacity,Image} from 'react-native'
import React, { useCallback } from 'react'
import * as WebBrowser from 'expo-web-browser'
import * as AuthSession from 'expo-auth-session';
import { useSSO } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
export const useWarmUpBrowser = () => {
  React.useEffect(() => {
    
    void WebBrowser.warmUpAsync()
    return () => {
      void WebBrowser.coolDownAsync()
    }
  }, [])
}
WebBrowser.maybeCompleteAuthSession();

export default function Login() {
  useWarmUpBrowser();
  const router = useRouter();
  const { startSSOFlow } = useSSO();
  
  const onPress = useCallback(async () => {
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: 'oauth_google',
        redirectUrl: AuthSession.makeRedirectUri(),
      });

      if (createdSessionId) {
        await setActive({ session: createdSessionId });
        router.push('/(tabs)/home')
      } else {
        console.log('Authentication incomplete or requires further action');
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
    }
  }, [router, startSSOFlow]);
  return (
    <View style={{ backgroundColor: '#fff', height: '100%', marginTop: 25 }}>
    <Image
        source={require('./../../assets/images/EVBanner.jpg')}
        style={{ width: '100%', height: 450, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}
      />

      <View style={{ padding: 20, justifyContent: 'center' }}>
        <Text style={{ fontFamily: 'outfit-bold', fontSize: 30, textAlign: 'center' }}>Ready to power up your journey?</Text>
        <Text style={{ fontFamily: 'outfit', fontSize: 18, textAlign: 'center',color:'#A9A9A9' }}>Charge your EV with ease and drive towards a greener future!</Text>
      </View>

      <TouchableOpacity
         onPress={onPress}
        style={{
          backgroundColor: '#E8B20E',
          padding: 14,
          marginTop: 20,
          borderRadius: 14,
          width: '90%',
          marginLeft: 20,
        }}
      >
        <Text style={{ fontFamily: 'outfit-medium', fontSize: 20, textAlign: 'center' }}>Get Started</Text>
      </TouchableOpacity>
    </View>
  )
}