import { View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useUser } from '@clerk/clerk-expo';
import { Redirect } from 'expo-router';
export default function index() {
  const { user, isLoaded, error } = useUser();
  const [redirectPath, setRedirectPath] = useState(null);
  
  useEffect(() => {
    if (isLoaded) {
      if (error && error.clerkError && error.errors && error.errors.some(err => err.code === 'session_exists')) {
        setRedirectPath('/(tabs)/home'); 
      } else if (user) {
        
         
        setRedirectPath('/(tabs)/home');
      } else {
        setRedirectPath('/login');
      }
    }
  
  
  }, [user, isLoaded, error]);

  if (redirectPath) {
    return <Redirect href={redirectPath} />;
  }

  return <View />; 
}