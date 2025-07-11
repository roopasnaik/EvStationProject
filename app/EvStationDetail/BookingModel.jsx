import { View, Text, TouchableOpacity, StyleSheet, FlatList, Modal, Image, TextInput, ToastAndroid } from 'react-native';
import React, { useEffect, useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import DateTimePicker from '@react-native-community/datetimepicker';
import Slider from '@react-native-community/slider';
import GlobalApi from '../Utils/GlobalApi'
import { useUser } from '@clerk/clerk-expo';
import moment from 'moment';
export default function BookingModel({booking, hideModal }) {
    const {user}= useUser();
    const [date, setDate] = useState(new Date());
    const [showPicker, setShowPicker] = useState(false);
    const [time, setTime] = useState([]);
    const [selectedTime, setSelectedTime] = useState([]);
    const [connector,setConnector]=useState([]);
    const [vehicle,setVehicle]=useState([]);
    const [chargingPercentage, setChargingPercentage] = useState(50);
    const [charge,setCharge]=useState([]);
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [price, setPrice] = useState(0);
    const [totalprice,setTotalprice]=useState([]);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [creditCardModal, setCreditCardModal] = useState(false);
    useEffect(()=>{
        getTime();
        
    },[])
    const onChange = (event, selectedDate) => {
        setShowPicker(false);
        if (selectedDate) {
            setDate(selectedDate);
        }
    };
    const handlePaymentSelection = (method) => {
        setPaymentMethod(method);
        if (method === "Credit Card") {
            setCreditCardModal(true); 
        } else if (method !== "On Cash") {
            setShowPaymentModal(true); 
        }
    };

    const confirmPayment = () => {
        setShowPaymentModal(false);
        setPaymentSuccess(true);
    };
    const getTime=()=>{
        const timeList=[];
        for(let i=6;i<=12;i++)
        {
            timeList.push({
                time:i+':00 AM'
            });
            timeList.push({
                time:i+':30 AM'
            });
        }
        for(let i=1;i<=11;i++)
            {
                timeList.push({
                    time:i+':00 PM'
                });
                timeList.push({
                    time:i+':30 PM'
                });
            }
            setTime(timeList);
    }
    const calculatePrice = (percentage) => {
        const baseRate = 2.5; 
        const calculated = baseRate * percentage;
        setPrice({ amount: calculated}); 
        setTotalprice(calculated);
    };

    const creatNewBooking=()=>{
        if (!selectedTime || !date || !totalprice || !chargingPercentage || !connector || !vehicle || !paymentMethod) {
            ToastAndroid.show('Please Fill All Details and make sure the payments', ToastAndroid.SHORT);
            return;
        }
        const data={
            username:user?.fullName,
            useremail:user?.primaryEmailAddress?.emailAddress,
            date:moment(date).format('DD-MM-yyyy'),
            time:selectedTime,
            price:totalprice,
            charging:chargingPercentage,
            connector:connector,
            vehicle:vehicle,
            payment:paymentMethod,
            evstationid:booking?.id
        }
        GlobalApi.createBooking(data).then(resp=>{
            ToastAndroid.show('Booking Created Successfully!',ToastAndroid.LONG);
            hideModal();
        })   }
    

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={hideModal} style={styles.backButton}>
                <Ionicons name="arrow-back-outline" size={24} color="black" />
                <Text style={styles.headerText}>Booking</Text>
            </TouchableOpacity>
            <Text style={{fontFamily:'outfit-bold',fontSize:20,marginBottom:5,color:'#4CAF50'}} >{booking?.name}</Text>
            <Text style={{fontFamily:'outfit-medium',fontSize:18}} >Select Date:</Text>
                    <TouchableOpacity onPress={() => setShowPicker(true)} >
                        <Text 
                      style={{
                        backgroundColor:'#fff1c9',padding:10,width:'100%',borderRadius:10,marginTop:10,marginBottom:10,borderWidth:1,borderColor:'#E8B20E'
                      }}
                      >{date.toLocaleDateString()}</Text>
                </TouchableOpacity>
                {showPicker && (
                    <DateTimePicker 
                        value={date}
                        mode="date"
                        display="calendar"
                        onChange={onChange}
                    />
                )}
                <View style={{marginBottom:10}}>
               <Text style={{fontFamily:'outfit-medium',fontSize:18,marginBottom:10}} >Select Time Slot:</Text>
               <FlatList
               data={time}
               horizontal={true}
               showsHorizontalScrollIndicator={false}
               renderItem={({item}) => (
                <TouchableOpacity onPress={()=>setSelectedTime(item.time)} style={{marginRight:10}} >
                    <Text style={[selectedTime==item.time?styles.selectTime:styles.unSelectTime]}>{item.time}</Text>
                </TouchableOpacity>
               )}
               /></View>
               <View style={{marginBottom:10}}>
               <Text style={{fontFamily:'outfit-medium',fontSize:18,marginBottom:10}} >Select Connector Type:</Text>
                <FlatList
                  data={booking?.connector}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item}) => (
                    <TouchableOpacity onPress={()=>setConnector(item.connector1)} style={{marginRight:10}} >
                        <Text style={[connector==item.connector1?styles.selectTime:styles.unSelectTime]} >{item.connector1}</Text>
                    </TouchableOpacity>
                  )}
                />
               </View>
               <View style={{marginBottom:10}}>
               <Text style={{fontFamily:'outfit-medium',fontSize:18,marginBottom:10}} >Select Vehicle Type:</Text>
                <FlatList
                  data={booking?.category}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({item}) => (
                    <TouchableOpacity onPress={()=>setVehicle(item.name)} style={{marginRight:10}} >
                        <Text style={[vehicle==item.name?styles.selectTime:styles.unSelectTime]} >{item.name}</Text>
                    </TouchableOpacity>
                  )}
                />
               </View>
               
               <Text style={{fontFamily:'outfit-medium',fontSize:18,marginBottom:10}}>Charging Percentage: {chargingPercentage}%</Text>
               <Slider
                style={{ width: '100%', height: 40 }}
                minimumValue={10}
                maximumValue={100}
                step={10}
                value={chargingPercentage}
                onValueChange={(value) => {
                setChargingPercentage(value);
                calculatePrice(value); 
                setCharge(chargingPercentage);
                }}
                minimumTrackTintColor="#E8B20E"
                maximumTrackTintColor="#ccc"
                thumbTintColor="#E8B20E"
                />
            
            
            <Text style={{fontFamily:'outfit-medium',fontSize:18,marginBottom:10}}>Select Payment Method:</Text>
            <FlatList
                data={[ "Phone Pay", "Google Pay", "Apple Pay", "Credit Card","On Cash"]}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => handlePaymentSelection(item)} style={{ marginRight: 10 }}>
                        <Text style={[paymentMethod === item ? styles.selectTime : styles.unSelectTime]}>
                            {item}
                        </Text>
                    </TouchableOpacity>
                )}
            />
            
            <Text style={{fontFamily:'outfit-bold',fontSize:18,marginBottom:10,color:'#17B169'}}>Total Price: {price.amount} .Rs</Text>
                <TouchableOpacity onPress={()=>creatNewBooking()} style={styles.confirmButton}>
                    <Text style={styles.confirmButtonText}>Confirm & Book</Text>
                </TouchableOpacity>

                <Modal visible={showPaymentModal} animationType="slide" transparent={true}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.label}>Scan QR Code to Pay</Text>
                        <Image source={{ uri: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Payment' }} style={styles.qrCode} />
                        <Text style={{fontFamily:'outfit-medium',fontSize:18,marginBottom:10}}>Total Price: {price.amount}.Rs</Text>
                        <TouchableOpacity style={styles.confirmButton} onPress={confirmPayment}>
                            <Text style={styles.confirmButtonText}>Payment Successful</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>




            <Modal visible={creditCardModal} animationType="slide" transparent={true}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Enter Credit Card Details</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Credit Card Number"
                            keyboardType="numeric"
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="CVV"
                            keyboardType="numeric"
                            secureTextEntry
                        />
                        <TouchableOpacity style={styles.modalButton} onPress={() => setCreditCardModal(false)}>
                            <Text style={styles.modalButtonText}>Submit Payment</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
       
            </View>
            
        
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff', // Dark theme background
        padding: 20,
        paddingTop: 30,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingBottom: 10,
    },
    headerText: {
        fontSize: 25,
       fontFamily:'outfit-medium'
    },
    confirmButton: {
        backgroundColor: '#4CAF50',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    confirmButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    selectTime:{
        padding:5,
        borderWidth:1,
        borderColor:'#E8B20E',
        borderRadius:99,
        paddingHorizontal:18,
        backgroundColor:'#fff1c9',
        
    },
    unSelectTime:{
        padding:5,
        borderWidth:1,
        borderColor:'#E8B20E',
        borderRadius:99,
        paddingHorizontal:18,
        color:'#E8B20E'
    }, modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
    modalContent: { backgroundColor: '#fff', padding: 20, borderRadius: 10, alignItems: 'center' },
    qrCode: { width: 200, height: 200, marginBottom: 20 },
    successMessage: { color: 'green', fontSize: 16, fontWeight: 'bold' },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        width: 300,
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
    },
    modalButton: {
        backgroundColor: '#E8B20E',
        padding: 10,
        borderRadius: 5,
        width: '100%',
        alignItems: 'center',
    },
    modalButtonText: {
        color: '#fff',
        fontSize: 16,
    },
});
