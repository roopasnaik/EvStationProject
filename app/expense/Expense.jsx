import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import GlobalApi from '../Utils/GlobalApi';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useUser } from '@clerk/clerk-expo';
import { useNavigation } from 'expo-router';

export default function Expense() {
    const { user } = useUser();
    const [bookingsList, setBookingList] = useState([]);
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);
    const [totalExpense, setTotalExpense] = useState(0);
    const [filteredBookings, setFilteredBookings] = useState([]);
    const navigation = useNavigation();

    useEffect(() => {
        navigation.setOptions({
            headerTransparent: true,
            headerTitle: '',
            BackHandler: '#fff',
        });
    }, []);

    useEffect(() => {
        if (user) {
            getUserBookings();
        }
    }, [user]);

    const getUserBookings = () => {
        GlobalApi.GetUserBookings(user?.primaryEmailAddress?.emailAddress).then(resp => {
            console.log("Got bookings:", resp.bookings);
            setBookingList(resp.bookings);
        });
    };

    // Parse DD-MM-YYYY format to a Date object
    const parseDateString = (dateStr) => {
        if (!dateStr) return null;
        
        const parts = dateStr.split('-');
        if (parts.length !== 3) return null;
        
        // Note: parts[0] is day, parts[1] is month (0-based in JS Date), parts[2] is year
        return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
    };

    // Format date to DD-MM-YYYY for display
    const formatDateDisplay = (date) => {
        return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
    };

    const calculateExpense = () => {
        // Convert picker dates to midnight for comparison
        const startDateTime = new Date(startDate);
        startDateTime.setHours(0, 0, 0, 0);
        
        const endDateTime = new Date(endDate);
        endDateTime.setHours(23, 59, 59, 999);
        
        const filtered = bookingsList.filter(booking => {
            if (!booking.date) return false;
            
            const bookingDate = parseDateString(booking.date);
            if (!bookingDate) return false;
            
            return bookingDate >= startDateTime && bookingDate <= endDateTime;
        });
        
        setFilteredBookings(filtered);
        
        const total = filtered.reduce((sum, booking) => {
            const price = Number(booking.totalprice) || 0;
            return sum + price;
        }, 0);
        
        setTotalExpense(total);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Expense Tracker</Text>
            
            <View style={styles.dateContainer}>
                <Text style={styles.dateLabel}>Start: {formatDateDisplay(startDate)}</Text>
                <TouchableOpacity style={styles.datePickerButton} onPress={() => setShowStartPicker(true)}>
                    <Text style={styles.datePickerText}>Select</Text>
                </TouchableOpacity>
            </View>
            
            {showStartPicker && (
                <DateTimePicker
                    value={startDate}
                    mode="date"
                    display="default"
                    onChange={(event, date) => {
                        setShowStartPicker(false);
                        if (date) setStartDate(date);
                    }}
                />
            )}
            
            <View style={styles.dateContainer}>
                <Text style={styles.dateLabel}>End: {formatDateDisplay(endDate)}</Text>
                <TouchableOpacity style={styles.datePickerButton} onPress={() => setShowEndPicker(true)}>
                    <Text style={styles.datePickerText}>Select</Text>
                </TouchableOpacity>
            </View>
            
            {showEndPicker && (
                <DateTimePicker
                    value={endDate}
                    mode="date"
                    display="default"
                    onChange={(event, date) => {
                        setShowEndPicker(false);
                        if (date) setEndDate(date);
                    }}
                />
            )}
            
            <TouchableOpacity style={styles.calculateButton} onPress={calculateExpense}>
                <Text style={styles.buttonText}>Show Total Expenses</Text>
            </TouchableOpacity>
            
            <Text style={styles.totalExpense}>Total Expense: ₹{totalExpense}</Text>
            
            <Text style={styles.sectionTitle}>
                {filteredBookings.length > 0 
                    ? `Expenses in Date Range (${filteredBookings.length})` 
                    : 'All Expenses'}
            </Text>
            
            <FlatList
                data={filteredBookings.length > 0 ? filteredBookings : bookingsList}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={styles.expenseItemContainer}>
                        <Text style={styles.expenseDate}>{item.date || 'No date'}</Text>
                        <Text style={styles.expenseItem}>₹{item?.totalprice || '0'}</Text>
                    </View>
                )}
                style={styles.listContainer}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
        paddingTop: 60,
    },
    title: {
        fontSize: 24,
        fontFamily:'outfit-medium',
        marginBottom: 20,
        color: '#333',
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 10,
    },
    dateLabel: {
        fontSize: 19,
        fontFamily:'outfit-medium',
        color: '#333',
        flex: 1,
    },
    datePickerButton: {
        backgroundColor: '#007bff',
        padding: 10,
        borderRadius: 10,
        width: 100,
        alignItems: 'center',
    },
    datePickerText: {
        color: '#fff',
        fontSize: 16,
    },
    calculateButton: {
        backgroundColor: '#28a745',
        padding: 12,
        borderRadius: 10,
        marginVertical: 15,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    totalExpense: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ff5722',
        marginVertical: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 10,
        marginBottom: 5,
        alignSelf: 'flex-start',
    },
    listContainer: {
        width: '100%',
    },
    expenseItemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 12,
        backgroundColor: '#fff',
        borderRadius: 8,
        marginBottom: 8,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 2,
    },
    expenseDate: {
        fontSize: 16,
        color: '#666',
    },
    expenseItem: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    }
});