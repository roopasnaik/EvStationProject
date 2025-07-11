import { View, Image, FlatList, StyleSheet,Dimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import GlobalApi from '../Utils/GlobalApi'

export default function Slider() {
 const [slider, setSlider] = useState([])
  useEffect(()=>{
    getSlider();
  },[])

    const getSlider=()=>{
        GlobalApi.GetSlider().then(resp=>{
            console.log(resp.sliders);
            setSlider(resp?.sliders)
        })
    }
  return (
    <View style={{
      paddingTop:10
    }}>
      <FlatList
       data={slider}
       horizontal={true}
       showsHorizontalScrollIndicator={false}
       renderItem={({item,index})=>(
        <View>
                <Image source={{uri:item?.image?.url}} style={styles.image} />
          </View>
       )}
      />
    </View>
  )
}
const styles = StyleSheet.create({
  image:{
          width:Dimensions.get('screen').width*0.89,
          height:170,
          borderRadius:15,
          marginRight:10,
          objectFit:'cover'

  }
  
})