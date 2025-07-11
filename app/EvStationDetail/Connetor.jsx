import { View, Text } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
export default function Connetor({connector}) {
  return (
    <View
        style={{
            flexDirection: 'colom',
            display:'flex',
            alignItems:'center',
            backgroundColor:'#fff',
            padding:10,
            margin:5,
            borderWidth:2,
            borderRadius:10,
            gap:10,
            flex:1
        }}
        >
        <MaterialCommunityIcons name="ev-plug-chademo" size={24} color="black" />
        <View>
            <Text
            style={{
                fontFamily:'outfit',
                fontSize:16,
                
            }}
            >{connector?.connector1}</Text>
            
        </View>
        </View>
  )
}