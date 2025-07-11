import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import {  useLocalSearchParams, useRouter } from 'expo-router'
export default function EvstationListItem({evstation}) {
     const router = useRouter();
  return (
    <TouchableOpacity 
    onPress={() => router.push({
        pathname: '/evstation-details',
        params: { evstation: JSON.stringify(evstation) } 
    })}
   
    style={{
        marginTop:20
    }}>
    <View style={styles.container}>
      <Image source={{uri:evstation?.image.url}} style={styles.image}  />
      <View style={{
        marginTop:8
      }}>
        <Text style={styles.stationName}>{evstation?.name}</Text>
        <Text style={styles.stationAddress}><Entypo name="location-pin" size={15} color="green" style={{marginRight:5}} />{evstation?.address}</Text>
        
        <View style={{
            marginTop:5
        }} >
        <Text style={{
            fontFamily:'outfit-medium',
            color:'#A9A9A9'

        }} >Connectors</Text>
        <Text style={styles.stationName}>{evstation.connections+ " Points "}</Text>
        </View>
        
    </View>
    </View>
    </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
    image:{
        width: 100,
        height: 100,
        borderRadius:15
    },
    container:{
        padding:10,
        backgroundColor:'#FFFFFF',
        borderRadius:15,
        marginRight:15,
        marginLeft:10,
        display:'flex',
        flexDirection:'row',
        gap:10
    },stationName:{
        fontSize:13,
        fontFamily:'outfit-bold'
    },
    stationAddress:{
        fontSize:10,
        fontFamily:'outfit',
        color:'#A9A9A9'
    }
})