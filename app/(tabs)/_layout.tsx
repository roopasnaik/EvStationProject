import { Tabs } from 'expo-router';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
export default function TabLayout() {
  return (
    <Tabs
    screenOptions={{
      tabBarActiveTintColor: '#32de84',
    }}
      >
      <Tabs.Screen
       name='home'
       options={{
        title:'Home',
        headerShown:false,
        tabBarIcon:({color})=><Ionicons name="home" size={24} color={color} />
       }}
      />
  
      <Tabs.Screen
        name='mapnav'
        options={{
          title:'Near By',
          headerShown:false,
          tabBarIcon:({color})=><Ionicons name="location" size={24} color={color} />
         }}
      />
      
      <Tabs.Screen
        name='booking'
        options={{
          title:'My Booking',
          headerShown:false,
          tabBarIcon:({color})=><Ionicons name="bookmark" size={24} color={color} />
         }}
      />
      <Tabs.Screen
        name='profile'
        options={{
          title:'Profile',
          headerShown:false,
          tabBarIcon:({color})=><Ionicons name="people-circle" size={24} color={color} />
         }}
      />
    </Tabs>
  );
}
