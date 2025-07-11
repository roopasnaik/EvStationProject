import { View, Text } from 'react-native'
import React from 'react'
import Header from '../Home/Header'
import Slider from '../Home/Slider'
import Category from '../Home/Category'
import NearBy from '../Home/NearBy'

export default function Home() {
  return (
    <View style={{
        padding:20,
        marginTop:25
    }}>
      <Header/>
      <Slider/>
      <Category/>
      <NearBy/>
    </View>
  )
}