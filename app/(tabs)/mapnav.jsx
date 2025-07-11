import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import AppMapView from '../MapNav/AppMapView'
import PlaceListView from '../Map/PlaceListView'
import GlobalApi from '../Utils/GlobalApi'
export default function Mapnav() {
  
  const [evstation, setEvstation] = useState([])
  useEffect(()=>{
    getEvstation();
    
  },[])

    const getEvstation=()=>{
      GlobalApi.GetNearEvstation().then((resp) => {
        console.log(resp.evstations);
        setEvstation(resp.evstations);

      })
    }
  return (
    <View>
      <AppMapView station={evstation} />
      <View style={styles.placeListContainer}>
        <PlaceListView  station={evstation} />
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
    placeListContainer:{
      position: 'absolute',
      bottom:0,
      zIndex:10,
      width:'100%',
      height:260,
    }
})