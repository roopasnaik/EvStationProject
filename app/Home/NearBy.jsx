import { View, Text, FlatList, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import GlobalApi from '../Utils/GlobalApi'
import NearByItem from './NearByItem'

export default function NearBy() {

  const [evstation, setEvstation] = useState([])
  useEffect(()=>{
    getEvstation();
  },[])

    const getEvstation=()=>{
      GlobalApi.GetNearEvstation().then((resp) => {
        console.log(resp.evstations);
        setEvstation(resp?.evstations);

      })
    }

  return (
    <View  
    style={{
        marginTop:10
    }}>
      <View style={styles.container} >
            <Text style={{fontFamily:'outfit-medium',fontSize:20}} >Near By Stations</Text>
            
            </View>
      <FlatList style={{
        marginTop:10
      }}
      data={evstation}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      renderItem={({item}) => (
        <View style={{
          marginRight:10
        }} >
          <NearByItem station={item} />
        </View>
      )}
      />
    </View>
  )
}
const styles = StyleSheet.create({
    container: {
         display:'flex',
         flexDirection:'row',
         justifyContent:'space-between',
         alignItems:'center'

    }
  
  })