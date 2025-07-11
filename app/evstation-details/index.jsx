import { View, Text, Image, BackHandler, ScrollView, StyleSheet, TouchableOpacity, Platform, Linking,Modal } from 'react-native';
import React, { useEffect, useState } from 'react';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import EvInfo from '../EvStationDetail/EvInfo';
import Ameities from '../EvStationDetail/Ameities';
import BookingModel from '../EvStationDetail/BookingModel';

export default function Index() {
    const [showModal,setShowModal]=useState(false);
    const { evstation } = useLocalSearchParams();
    const navigation = useNavigation();
    const parsedEvstation = evstation ? JSON.parse(evstation) : null;
    const onDirectionClick=()=>{
        const url = Platform.select({
            ios: `http://maps.apple.com/?daddr=${parsedEvstation?.location?.latitude},${parsedEvstation?.location?.longitude}`,
            android: `geo:${parsedEvstation?.location?.latitude},${parsedEvstation?.location?.longitude}?q=${parsedEvstation?.location?.latitude},${parsedEvstation?.location?.longitude}`
        });
        Linking.openURL(url).catch(err => console.error("An error occurred", err));
    }
 
    useEffect(() => {
        navigation.setOptions({
            headerTransparent: true,
            headerTitle: '',
            BackHandler:'#fff',
            
        });

        console.log("Parsed Evstation Data:", parsedEvstation);
    }, []);

    return (
        <View  style={{
            flex: 1 
        }} >
          
           <EvInfo evstation={parsedEvstation} />
        <View style={styles.bottom}>
                       <TouchableOpacity onPress={() =>setShowModal(true)} style={[styles.adoptBtn, styles.halfWidth]}>
                       <Text style={styles.buttonText1}>Book Slot</Text>
                       </TouchableOpacity>
            
                       <TouchableOpacity onPress={() => onDirectionClick()} style={[styles.adoptBtn1, styles.halfWidth]}>
                        <Text style={styles.buttonText}>Get Direction</Text>
                      </TouchableOpacity>
                      </View>
                      <Modal
                       animationType='slide'
                       visible={showModal}
                      >
                        <BookingModel booking={parsedEvstation} hideModal={()=>setShowModal(false)} />
                      </Modal>
           
        </View>
    );
}
const styles = StyleSheet.create({
  bottom: {
    position: 'absolute',
    bottom: 0, // Added some spacing from bottom
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 15, 
    backgroundColor:'#fff',
    borderRadius:20
  },
  halfWidth: {
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5
  },
  adoptBtn: {
    backgroundColor: '#ffffff',
    paddingVertical: 15,
    borderRadius: 20, // Rounded corners
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5, // Shadow for Android
    borderWidth: 2,
    borderColor: '#03C03C', // Green border
  },
  adoptBtn1: {
    backgroundColor: '#03C03C',
    paddingVertical: 15,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'outfit-medium',
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonText1: {
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'outfit-medium',
    color: '#03C03C',
    fontWeight: 'bold',
  },
});
