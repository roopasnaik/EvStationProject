import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import GlobalApi from '../Utils/GlobalApi'
import {  useLocalSearchParams, useRouter } from 'expo-router'
import { useNavigation } from "@react-navigation/native";

export default function Category() {
    const router = useRouter();
    const [categories, setCategories] = useState();
    const navigation = useNavigation();
    useEffect(()=>{
        getCategory();
    },[])

    const getCategory=()=>{
        GlobalApi.GetCategory().then(resp=>{
            console.log(resp?.categories);
            setCategories(resp?.categories);
        })
    }
    const category = useLocalSearchParams();
  return (
    <View style={
        {
            marginTop:10
        }
    }>
        <View style={styles.container} >
      <Text style={{fontFamily:'outfit-medium',fontSize:20}} >Category</Text>
      
      </View>
        <FlatList
         data={categories}
         numColumns={4}
         renderItem={({item,index}) => (
            <View>
                <TouchableOpacity 
                 onPress={() => router.push(`/Home/EvstationByCategory?category=${item.name}`)}
                  >
            <View style={styles.imagecontainer}
            >
        <Image source={{uri:item?.image?.url}} style={{width:70,height:70, borderRadius:99}} />
        </View>
        <Text style={{fontFamily:'outfit',textAlign:'center'}}>{item?.name}</Text>
        </TouchableOpacity>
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

    },
    imagecontainer:{
        backgroundColor:'#fff1c9',
        padding:5,
        borderRadius:99,
        borderWidth:2,
        borderColor:'#E8B20E',
        alignItems:'center',
        margin:5
     }
})