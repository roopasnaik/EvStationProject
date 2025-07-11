import { Marker } from 'react-native-maps'
import React, { useContext } from 'react'
import { Image } from 'react-native'
import { SelectMarkerContext } from '../Context/SelecteMarkerContext'

export default function Markers({index, place }) {
    const {selectedMarker,setSelectedMarker} = useContext(SelectMarkerContext)
  return (
    <Marker
      coordinate={{
        latitude: place?.location?.latitude,
        longitude: place?.location?.longitude
      }}
      onPress={()=>setSelectedMarker(index)}
    >
      <Image 
        source={require('./../../assets/images/marker.png')} 
        style={{ width: 35, height: 35, resizeMode: 'cover' }} 
      />
    </Marker>
  )
}
