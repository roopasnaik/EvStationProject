import { View, Text, StyleSheet, Image } from 'react-native'
import React, { useContext, useEffect } from 'react'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import MapViewStyle from '../Utils/MapViewStyle.json'
import {UserLocationContext }from '../Context/UserLocationContext'
import Markers from '../Map/Markers';
export default function AppMapView({station}) {
  const {location,setLocation}=useContext(UserLocationContext);


  return location?.latitude && (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        customMapStyle={MapViewStyle}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.0221,
          longitudeDelta: 0.0321,
        }}
      >
        
        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude
          }}
        >
          <Image 
            source={require('./../../assets/images/car1.png')}
            style={{width: 35, height: 35, resizeMode: 'cover'}}
          />
        </Marker>
        {
          station&&station.map((item, index) => (
           <Markers place={item} index={index} key={index} />
          ))}
        </MapView>
        </View>
  )
}

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%',
  },
  evMarker: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  evIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'green',
    borderWidth: 2,
    borderColor: 'white',
  },
  attribution: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 3,
    borderRadius: 3,
  },
  attributionText: {
    fontSize: 10,
    color: '#333',
  }
});
