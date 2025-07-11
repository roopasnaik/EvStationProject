import { View, Text  ,Image, FlatList, TouchableOpacity} from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useAuth, useUser } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
export default function Profile() {
  const router = useRouter();
  const Menu=[
    
   {
     id:2,
     name:"Home",
     icon:"home",
     path:'(tabs)/home'
   },
   {
     id:1,
     name:"Near BY Stations",
     icon:"location",
     path:'(tabs)/mapnav'
   },
   {
     id:4,
     name:"My Booking",
     icon:"bookmark",
     path:'(tabs)/booking'
   },
   {
    id:6,
    name:"My Expense",
    icon:"logo-bitcoin",
    path:'/expense/Expense'
  },
   {
     id:5,
     name:"Logout",
     icon:"exit",
     path:'logout'
   }
  ]
 const {user}=useUser();
 const {signOut}=useAuth();
 const onPressMenu = async (menu) => {
   if (menu.path === 'logout') { 
     try {
       await signOut(); 
       router.replace('/login'); 
     } catch (error) {
       console.error("Logout Error:", error);
     }
     return;
   } 
   router.push(menu.path);
 }

  
  return (
    <View
     style={{
      padding:20
     }}
     >
      <Text
      style={{
        fontSize:30,
        fontFamily:'outfit-medium'
      }}>Profile</Text>
      <View style={{
        display:'flex',
        alignItems:'center'
      }}>
      <Image source={{uri:user?.imageUrl}}
      style={{
        width:100,
        height:100,
        borderRadius:50

      }} />
      <Text
       style={{
        fontSize:20,
        fontFamily:'outfit-medium',
        marginTop:10
       }}
      >{user?.fullName}</Text>
      <Text
       style={{
        fontSize:15,
        fontFamily:'outfit',
        color:'#A9A9A9'
       }}>{user?.primaryEmailAddress?.emailAddress}</Text>
      </View>

     <FlatList
     style={{
      marginTop:20
     }}
      data={Menu}
      renderItem={({item,index}) => (
        <TouchableOpacity 
        onPress={()=>onPressMenu(item)}
        style={{
          marginVertical:7,
          display:'flex',
          flexDirection:'row',
          alignItems:'center',
          gap:10,
          backgroundColor:'#fff',
          padding:10,
          borderRadius:10
        }}>
          <Ionicons name={item.icon} size={30} color="#E8B20E" 
          style={{
            padding:10,
            backgroundColor:'#fff1c9',
            borderRadius:10,
          }}
          />
          <Text
           style={{
            fontSize:20,
            fontFamily:'outfit',
           }}
          >{item.name}</Text>
        </TouchableOpacity>
      )}
     />

    </View>
  )
}