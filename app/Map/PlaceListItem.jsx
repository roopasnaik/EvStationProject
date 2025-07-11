import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, Pressable, Platform, Linking } from 'react-native'
import React from 'react'
import { router } from 'expo-router'
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function PlaceListItem({station}) {

    const onDirectionClick=()=>{
        const url = Platform.select({
            ios: `http://maps.apple.com/?daddr=${station?.location?.latitude},${station?.location?.longitude}`,
            android: `geo:${station?.location?.latitude},${station?.location?.longitude}?q=${station?.location?.latitude},${station?.location?.longitude}`
        });
        Linking.openURL(url).catch(err => console.error("An error occurred", err));
    }
    

  return (
    <TouchableOpacity style={styles.container} 
       onPress={() => router.push({
        pathname: '/evstation-details',
        params: { evstation: JSON.stringify(station) } 
    })}>
      <Image source={{uri:station?.image?.url}} 
      style={{
        width: Dimensions.get('screen').width*0.9,
        height: 140,
        borderRadius:10
      }}
      />
      <View 
       style={{
        marginTop:5
       }}
      >
        <Text style={styles.stationName}>{station.name}</Text>
        <Text style={styles.stationAddress} ><Entypo name="location-pin" size={15} color="green" style={{marginRight:5}} />{station.address}</Text>
        <View style={{
            flexDirection:'row',
            justifyContent:'space-between',
            display:'flex',
            alignItems:'center',
        }}>
        <View style={{
            marginTop:5
        }} >
        <Text style={{
            fontFamily:'outfit-medium',
            color:'#A9A9A9'

        }} >Connectors</Text>
        <Text style={styles.stationName}>{station.connections+ " Points "}</Text>
        </View>
        <Pressable  onPress={()=>onDirectionClick()} style={{
            backgroundColor:'#03C03C',
            padding:10,
            marginRight:10,
            marginBottom:5,
            borderRadius:7
        }}>
        <FontAwesome name="location-arrow" size={24} color="white" /></Pressable>
        </View>
      </View>
      </TouchableOpacity>
  )
}
const styles = StyleSheet.create({
    container:{
        padding:10,
        backgroundColor:'#fff',
        borderRadius:10,
        width:Dimensions.get('screen').width*0.95,
        margin:8
    },
    stationName:{
        fontSize:12,
        fontFamily:'outfit-bold'
    },
    stationAddress:{
        fontSize:10,
        fontFamily:'outfit',
        color:'#A9A9A9'
    }
})