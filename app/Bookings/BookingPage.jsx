import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import Entypo from '@expo/vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';
import GlobalApi from '../Utils/GlobalApi';
import { useUser } from '@clerk/clerk-expo';

export default function EvstationListItem({ booking, evstation }) {
  

  return (
    <View style={{ marginTop: 15 }}>
      <View style={styles.container}>
        <Image source={{ uri: evstation?.image.url }} style={styles.image} />
        <View style={{ marginTop: 8 }}>
          <Text style={styles.stationName}>{evstation?.name}</Text>
          <Text style={styles.stationAddress}>
            <Entypo name="location-pin" size={15} color="green" style={{ marginRight: 5 }} />
            {evstation?.address}
          </Text>
          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>{booking?.bookStatus}</Text>
            {booking?.payment === 'On Cash' ? (
              <Text style={styles.notPaidText}>Not Paid: {booking?.totalprice}</Text>
            ) : (
              <Text style={styles.paidText}>Paid</Text>
            )}
          </View>
          <View style={{ marginTop: 5 }}>
            <Text style={styles.bookingTime}>
              <AntDesign name="calendar" size={20} color="#800080" /> {booking?.date} at {booking?.time}
            </Text>
          </View>
          
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
    borderRadius: 15,
  },
  container: {
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginHorizontal: 10,
    flexDirection: 'row',
    gap: 10,
  },
  stationName: {
    fontSize: 13,
    fontFamily: 'outfit-bold',
  },
  stationAddress: {
    fontSize: 10,
    fontFamily: 'outfit',
    color: '#A9A9A9',
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  statusText: {
    marginTop: 4,
    fontFamily: 'outfit',
    fontSize: 10,
    padding: 3,
    color: '#800080',
    backgroundColor: '#DDA0DD',
    borderRadius: 3,
    paddingHorizontal: 7,
  },
  notPaidText: {
    marginTop: 4,
    fontFamily: 'outfit',
    fontSize: 12,
    padding: 3,
    color: '#AA0000',
    backgroundColor: '#fd5c63',
    borderRadius: 3,
    paddingHorizontal: 7,
  },
  paidText: {
    marginTop: 4,
    fontFamily: 'outfit',
    fontSize: 10,
    padding: 3,
    color: '#00563B',
    backgroundColor: '#32de84',
    borderRadius: 3,
    paddingHorizontal: 7,
  },
  bookingTime: {
    fontFamily: 'outfit',
    color: '#a0a0a0',
    fontSize: 14,
  },
  cancelButton: {
    marginTop: 10,
    backgroundColor: '#ff0000',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'outfit-bold',
  },
});
