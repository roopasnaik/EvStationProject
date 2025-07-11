import { View, Text, FlatList,Modal, Button, TouchableOpacity  } from 'react-native'
import React, { useEffect, useState } from 'react'
import GlobalApi from '../Utils/GlobalApi'
import { useUser } from '@clerk/clerk-expo'
import BookingPage from '../Bookings/BookingPage';


export default function Booking() {
  const {user} =useUser();
  const [bookingsList,setBookingList]=useState([]);
  const [loader,setLoder]=useState(false);
  

  useEffect(()=>{
    if(user)
    {
  getUserBookings();
      
    }
  },[user])
 
  const getUserBookings=()=>{
    setLoder(true)
    GlobalApi.GetUserBookings(user?.primaryEmailAddress?.emailAddress).then(resp=>{
      setBookingList(resp.bookings);
      setLoder(false)
    })
  }
  return (
    <View  style={{
      marginTop:20
    }}>
      <View style={{
        padding:20
      }}>
      <Text 
       style={{
        fontSize: 20,
        fontFamily:'outfit-medium'
       }}
       >My Booking</Text>
       </View>
       <FlatList
       onRefresh={()=>getUserBookings()}
       refreshing={loader}
       data={bookingsList}
       renderItem={({item,index})=>(
        <BookingPage booking={item} evstation={item?.evstation}/>
       )}
       />
       
    </View>
  )
}