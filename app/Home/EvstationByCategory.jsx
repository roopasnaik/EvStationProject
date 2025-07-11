import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import GlobalApi from '../Utils/GlobalApi';
import EvstationListItem from './EvstationListItem';

export default function EvstationByCategory() {
  const { category } = useLocalSearchParams(); 
  const [evstationList,setEvstationList]=useState([]);
  const navigation=useNavigation();
  useEffect(()=>{
    navigation.setOptions({
      headerTransparent:true,
      headerTitle:''
    })
    GetEvStationByCategory();
  },[]);

  const GetEvStationByCategory=()=>{
    GlobalApi.GetEvstationByCategory(category).then(resp=>{
      console.log(resp?.evstations);
      setEvstationList(resp?.evstations);
    })
  }
  
  return (
    <View>
    <View style={{paddingLeft:40,marginTop:40,alignItems:'center'}}>
      <Text style={{fontFamily:'outfit-medium',fontSize:20}} >Showing EV Stations for {category}</Text>
    </View>
    <FlatList
      data={evstationList}
      renderItem={({item, index}) => (
        <EvstationListItem evstation={item} />
      )}

    />
    </View>
  );
}
