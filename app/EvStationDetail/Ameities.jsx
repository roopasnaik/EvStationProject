import { View, Text,Image, StyleSheet } from 'react-native'
import React from 'react'

export default function Ameities({ameitie}) {
  return (
    <View style={{
        display:'flex',
        justifyContent:'space-between',
        alignItems:'center'
    }} >
            <View style={styles.imagecontainer}>
        <Image source={{uri:ameitie?.image?.url}} 
            style={{width:50,height:50, borderRadius:99}}
          /></View>
            
        </View>
  )
}
const styles = StyleSheet.create({
    container: {
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center'

   },
    imagecontainer:{
        backgroundColor:'#fff',
        padding:2,
        borderRadius:99,
        borderWidth:2,
        alignItems:'center',
        margin:5
     }
})