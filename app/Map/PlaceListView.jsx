import { View, Text,FlatList, Dimensions } from 'react-native'
import React, { useContext, useEffect, useRef } from 'react'
import PlaceListItem from './PlaceListItem'
import { SelectMarkerContext } from '../Context/SelecteMarkerContext'
export default function PlaceListView({station}) {
  const {selectedMarker,setSelectedMarker} = useContext(SelectMarkerContext)
    const flatListRef =useRef(null);
    useEffect(() => {
      if (station?.length > 0) {
        scrollToIndex(selectedMarker); 
      }
    }, [selectedMarker]);

const scrollToIndex=(index)=>{
flatListRef.current?.scrollToIndex({animated:true,index});
}

const getItemLayout = (_, index) => ({
  length: Dimensions.get('window').width,
  offset: Dimensions.get('window').width * index,
  index
});

  return (
    <View>
         <FlatList
         data={station}
         horizontal={true}
         pagingEnabled
         ref={flatListRef}
         getItemLayout={getItemLayout}
         showsHorizontalScrollIndicator={false}
         renderItem={({item,index}) => 
         <PlaceListItem station={item} key={index} />}
         />
      
    </View>
  )
}