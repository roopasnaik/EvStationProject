import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Pressable, ScrollView, Modal } from 'react-native';
import React, { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import Connetor from './Connetor'
import Ameities from './Ameities';
import { FontAwesome } from '@expo/vector-icons';
import BookingModel from './BookingModel'


export default function EvInfo({ evstation }) {
  
  const [readMore,setReadMore]=useState(true);
  return (
    <View>
    <ScrollView >
    <View style={styles.container}>
      <Image source={{ uri: evstation.image.url }} style={styles.image} />
      <View style={styles.infoContainer}>
        <View style={styles.header}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{evstation?.name}</Text>
            <View style={styles.addressContainer}>
                <FontAwesome name="map-marker" size={18} color="green" style={styles.locationIcon} />
                <Text style={styles.address}>{"  "+evstation?.address}</Text>
                
            </View>
            
            <FlatList
              data={evstation?.category}
              horizontal={true}
              renderItem={({ item }) => <Text style={styles.category}>{item?.name}</Text>}
              keyExtractor={(item, index) => index.toString()}
            />
            <Text style={styles.timing}>Open: 06:00 AM to 11:00 PM</Text>
          </View>
          
        </View>
        <View style={{borderWidth:0.7,borderColor:'#a0a0a0',marginTop:20}} ></View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Amenities</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={evstation.ameitie}
            renderItem={({ item }) => <Ameities ameitie={item} />}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
        <View style={{borderWidth:0.7,borderColor:'#a0a0a0',marginTop:20}} ></View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connection Types</Text>
          <FlatList
            numColumns={3}
            data={evstation.connector}
            renderItem={({ item }) => <Connetor connector={item} />}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
        <View style={{borderWidth:0.7,borderColor:'#a0a0a0',marginTop:20}} ></View>
        <View style={styles.aboutContainer}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text  numberOfLines={readMore?3:20} style={styles.aboutText}>{evstation.about}</Text>
          <Pressable
         onPress={()=>setReadMore(false)}
      >
        <Text
        style={{
            fontSize: 12,
            color:'#00BFFF',
            fontFamily:'outfit-medium'
        }}
        >
            Ream More
        </Text>
      </Pressable>
        </View>
      </View>
      <View style={{
                  height:70
                 }}></View>
    </View>
    </ScrollView>
          
              </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    
  },
  textContainer: {
    flex: 1,
   
  },
  image: {
    width: '100%',
    height: 260,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  infoContainer: {
    padding: 13,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontFamily:'outfit-bold',
    color: '#2f3542',
  },
  address: {
    fontSize: 15,
    color: '#636e72',
    marginTop: 4,
    fontFamily:'outfit-medium',
  },
  category: {
    fontSize: 14,
    color: '#fff',
    marginTop: 6,
    backgroundColor:'#DDA0DD',
    padding: 4,
    marginRight:10,
    borderRadius:5
  },
  timing: {
    fontSize: 12,
    color: '#a0a0a0',
    marginTop: 6,
    fontFamily:'outfit',
    
  },
  heartIcon: {
    padding: 8,
    borderRadius: 20,
    
  },
  section: {
    marginTop: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily:'outfit-medium',
    color: '#2f3542',
    marginBottom: 5,
  },
  aboutContainer: {
    marginTop: 22,
  },
  aboutText: {
    fontSize: 15,
    color: '#636e72',
    textAlign:'justify'
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    
  },
  
});
