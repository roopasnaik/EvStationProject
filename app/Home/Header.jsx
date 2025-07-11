import { View, Text, Image } from 'react-native'
import React from 'react'
import { useUser } from '@clerk/clerk-expo';
export default function Header() {
   const {user}=useUser();
  return (
    <View  
    >
    <View  style={{
      flexDirection: 'row',
      display:'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
     
    }}>
      <View>
      <Text style={{fontFamily:'outfit',fontSize:18}} >Welcome, </Text>
      
      <Text style={{fontFamily:'outfit-medium',fontSize:30}}>{user?.fullName}</Text>
      {/* <Text>{user?.primaryEmailAddress?.emailAddress}</Text> */}
    </View>
    <Image source={{uri:user?.imageUrl}} 
    style={{width:50,height:50,borderRadius:99,borderWidth:1}}/>
    </View>
    </View>
  )
}