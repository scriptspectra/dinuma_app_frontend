import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HistoryScreen() {
    const [activeFilter, setActiveFilter] = useState('All');
    const filters = ['All', 'Wins', 'Pending', 'Loss'];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Scans</Text>

                <View style={styles.searchBox}>
                    <Ionicons name="search" size={18} color="#A3A3A3" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search ticket number..."
                        placeholderTextColor="#A3A3A3"
                    />
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
                    {filters.map((f) => (
                        <TouchableOpacity
                            key={f}
                            style={[styles.filterPill, activeFilter === f && styles.filterPillActive]}
                            onPress={() => setActiveFilter(f)}
                            activeOpacity={0.7}
                        >
                            <Text style={[styles.filterPillText, activeFilter === f && styles.filterPillTextActive]}>{f}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainContent}>

                <Text style={styles.dateHeader}>Today</Text>

                <TouchableOpacity style={styles.historyItem} activeOpacity={0.8}>
                    <View style={styles.hLeft}>
                        <View style={styles.hIcon}>
                            <MaterialCommunityIcons name="crown" size={24} color="#FACC15" />
                        </View>
                        <View style={styles.hInfo}>
                            <Text style={styles.hName}>මහජන සම්පත</Text>
                            <Text style={styles.hMeta}>#5892 • 10:30 AM</Text>
                        </View>
                    </View>
                    <View style={styles.hRight}>
                        <View style={styles.statusPendingBg}>
                            <Text style={styles.statusPending}>Pending</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.historyItem, { opacity: 0.7 }]} activeOpacity={0.8}>
                    <View style={styles.hLeft}>
                        <View style={styles.hIcon}>
                            <Ionicons name="leaf" size={22} color="#10B981" />
                        </View>
                        <View style={styles.hInfo}>
                            <Text style={styles.hName}>ගොවිසෙත</Text>
                            <Text style={styles.hMeta}>#2201 • 09:15 AM</Text>
                        </View>
                    </View>
                    <View style={styles.hRight}>
                        <View style={styles.statusPendingBg}>
                            <Text style={styles.statusPending}>Pending</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                <Text style={styles.dateHeader}>Yesterday</Text>

                <TouchableOpacity style={[styles.historyItem, { borderColor: 'rgba(16, 185, 129, 0.3)' }]} activeOpacity={0.8}>
                    <View style={styles.hLeft}>
                        <View style={styles.hIcon}>
                            <Ionicons name="home" size={22} color="#3B82F6" />
                        </View>
                        <View style={styles.hInfo}>
                            <Text style={styles.hName}>අද කෝටිපති</Text>
                            <Text style={styles.hMeta}>#1104 • Jan 25</Text>
                        </View>
                    </View>
                    <View style={styles.hRight}>
                        <Text style={styles.winAmount}>Rs. 1,000</Text>
                        <Text style={styles.statusWinner}>Winner!</Text>
                    </View>
                </TouchableOpacity>

                <Text style={styles.dateHeader}>Last Week</Text>

                <TouchableOpacity style={styles.historyItem} activeOpacity={0.8}>
                    <View style={styles.hLeft}>
                        <View style={styles.hIcon}>
                            <MaterialCommunityIcons name="crown" size={24} color="#FACC15" />
                        </View>
                        <View style={styles.hInfo}>
                            <Text style={styles.hName}>මහජන සම්පත</Text>
                            <Text style={styles.hMeta}>#5880 • Jan 20</Text>
                        </View>
                    </View>
                    <View style={styles.hRight}>
                        <Text style={[styles.winAmount, { fontSize: 13 }]}>Rs. 20</Text>
                        <Text style={styles.statusWinner}>Won</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.historyItem, { opacity: 0.7 }]} activeOpacity={0.8}>
                    <View style={styles.hLeft}>
                        <View style={styles.hIcon}>
                            <Ionicons name="leaf" size={22} color="#10B981" />
                        </View>
                        <View style={styles.hInfo}>
                            <Text style={styles.hName}>ගොවිසෙත</Text>
                            <Text style={styles.hMeta}>#2190 • Jan 18</Text>
                        </View>
                    </View>
                    <View style={styles.hRight}>
                        <Text style={styles.statusLoss}>No Win</Text>
                    </View>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 5,
        backgroundColor: '#121212',
        zIndex: 100,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#F5F5F5',
        marginBottom: 15,
    },
    searchBox: {
        position: 'relative',
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#262626',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 14,
        paddingHorizontal: 15,
        height: 44,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        color: '#F5F5F5',
        fontSize: 14,
    },
    filterScroll: {
        paddingBottom: 10,
        gap: 10,
    },
    filterPill: {
        backgroundColor: '#262626',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        marginRight: 10,
    },
    filterPillActive: {
        backgroundColor: '#10B981',
        borderColor: '#10B981',
    },
    filterPillText: {
        fontSize: 12,
        color: '#A3A3A3',
        fontWeight: '500',
    },
    filterPillTextActive: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    mainContent: {
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    dateHeader: {
        fontSize: 12,
        fontWeight: '600',
        color: '#A3A3A3',
        marginTop: 20,
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    historyItem: {
        backgroundColor: '#262626',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
    },
    hLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    hIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.05)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    hInfo: {
        flexDirection: 'column',
    },
    hName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#F5F5F5',
    },
    hMeta: {
        fontSize: 11,
        color: '#A3A3A3',
        marginTop: 2,
    },
    hRight: {
        alignItems: 'flex-end',
    },
    statusPendingBg: {
        backgroundColor: 'rgba(245, 158, 11, 0.15)',
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
    },
    statusPending: {
        color: '#F59E0B',
        fontSize: 12,
        fontWeight: '500',
    },
    statusLoss: {
        color: '#A3A3A3',
        fontSize: 12,
        fontWeight: '500',
    },
    winAmount: {
        color: '#10B981',
        fontSize: 15,
        fontWeight: '700',
    },
    statusWinner: {
        fontSize: 10,
        color: '#10B981',
        marginTop: 2,
    },
});
