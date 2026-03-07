import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ResultsScreen() {
    const [activeTab, setActiveTab] = useState('Today');
    const tabs = ['Today', 'Yesterday', 'Past Results'];

    // Custom Date UI mock state
    const [showDatePickerMock, setShowDatePickerMock] = useState(false);
    const [selectedMockDate, setSelectedMockDate] = useState('Jan 26, 2026');

    const selectMockDate = () => {
        setSelectedMockDate('Feb 14, 2026');
        setActiveTab('Past Results');
        setShowDatePickerMock(false);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <Text style={styles.pageTitle}>Latest Results</Text>
                    <TouchableOpacity onPress={() => setShowDatePickerMock(true)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <Ionicons name="calendar-outline" size={24} color="#F5F5F5" />
                    </TouchableOpacity>
                </View>

                <View style={styles.dateTabs}>
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, activeTab === tab && styles.tabActive]}
                            onPress={() => setActiveTab(tab)}
                            activeOpacity={0.8}
                        >
                            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Mock Date Picker UI */}
            <Modal visible={showDatePickerMock} transparent={true} animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.calendarModal}>
                        <View style={styles.calendarHeader}>
                            <Text style={styles.calendarTitle}>Select Date</Text>
                            <TouchableOpacity onPress={() => setShowDatePickerMock(false)}>
                                <Ionicons name="close" size={24} color="#A3A3A3" />
                            </TouchableOpacity>
                        </View>
                        {/* Mock Calendar Grid purely for visual representation */}
                        <View style={styles.calendarGrid}>
                            <View style={styles.calendarRow}>
                                <Text style={styles.calDay}>S</Text><Text style={styles.calDay}>M</Text><Text style={styles.calDay}>T</Text><Text style={styles.calDay}>W</Text><Text style={styles.calDay}>T</Text><Text style={styles.calDay}>F</Text><Text style={styles.calDay}>S</Text>
                            </View>
                            <View style={styles.calendarRow}>
                                <Text style={styles.calDateEmpty}></Text><Text style={styles.calDateEmpty}></Text><Text style={styles.calDate}>1</Text><Text style={styles.calDate}>2</Text><Text style={styles.calDate}>3</Text><Text style={styles.calDate}>4</Text><Text style={styles.calDate}>5</Text>
                            </View>
                            <View style={styles.calendarRow}>
                                <Text style={styles.calDate}>6</Text><Text style={styles.calDate}>7</Text><Text style={styles.calDate}>8</Text><Text style={styles.calDate}>9</Text><Text style={styles.calDate}>10</Text><Text style={styles.calDate}>11</Text><Text style={styles.calDate}>12</Text>
                            </View>
                            <View style={styles.calendarRow}>
                                <Text style={styles.calDate}>13</Text>
                                <TouchableOpacity style={styles.calDateActive} onPress={selectMockDate}><Text style={styles.calDateActiveText}>14</Text></TouchableOpacity>
                                <Text style={styles.calDate}>15</Text><Text style={styles.calDate}>16</Text><Text style={styles.calDate}>17</Text><Text style={styles.calDate}>18</Text><Text style={styles.calDate}>19</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Results List */}
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainContent}>
                <View style={styles.resultsContainer}>

                    {/* Result Card 1 */}
                    <View style={styles.resultCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.lotteryIdentity}>
                                <View style={[styles.lottoIcon, { backgroundColor: 'rgba(250, 204, 21, 0.1)' }]}>
                                    <MaterialCommunityIcons name="crown" size={20} color="#FACC15" />
                                </View>
                                <View style={styles.lottoDetails}>
                                    <Text style={styles.lottoName}>මහජන සම්පත</Text>
                                    <Text style={styles.drawDate}>
                                        {activeTab === 'Past Results' ? selectedMockDate : 'Jan 26, 2026'}
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.drawNo}>No. 5892</Text>
                        </View>

                        <View style={styles.ballsRow}>
                            <View style={[styles.ball, styles.ballLetter]}><Text style={styles.ballLetterText}>M</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>14</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>32</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>09</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>88</Text></View>
                        </View>

                        <View style={styles.cardFooter}>
                            <Text style={styles.jackpotLabel}>Next Jackpot</Text>
                            <Text style={styles.jackpotValue}>Rs. 24,500,000</Text>
                        </View>
                    </View>

                    {/* Result Card 2 */}
                    <View style={styles.resultCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.lotteryIdentity}>
                                <View style={[styles.lottoIcon, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                                    <Ionicons name="leaf" size={20} color="#10B981" />
                                </View>
                                <View style={styles.lottoDetails}>
                                    <Text style={styles.lottoName}>ගොවිසෙත</Text>
                                    <Text style={styles.drawDate}>
                                        {activeTab === 'Past Results' ? selectedMockDate : 'Jan 26, 2026'}
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.drawNo}>No. 2201</Text>
                        </View>

                        <View style={styles.ballsRow}>
                            <View style={[styles.ball, styles.ballLetter]}><Text style={styles.ballLetterText}>G</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>02</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>11</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>45</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>63</Text></View>
                        </View>

                        <View style={styles.cardFooter}>
                            <Text style={styles.jackpotLabel}>Next Jackpot</Text>
                            <Text style={styles.jackpotValue}>Rs. 65,000,000</Text>
                        </View>
                    </View>

                    {/* Result Card 3 */}
                    <View style={styles.resultCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.lotteryIdentity}>
                                <View style={[styles.lottoIcon, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                                    <Ionicons name="home" size={20} color="#3B82F6" />
                                </View>
                                <View style={styles.lottoDetails}>
                                    <Text style={styles.lottoName}>අද කෝටිපති</Text>
                                    <Text style={styles.drawDate}>
                                        {activeTab === 'Past Results' ? selectedMockDate : 'Jan 26, 2026'}
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.drawNo}>No. 1104</Text>
                        </View>

                        <View style={styles.ballsRow}>
                            <View style={[styles.ball, styles.ballLetter]}><Text style={styles.ballLetterText}>K</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>07</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>22</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>39</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>50</Text></View>
                        </View>

                        <View style={styles.cardFooter}>
                            <Text style={styles.jackpotLabel}>Next Jackpot</Text>
                            <Text style={styles.jackpotValue}>Rs. 8,000,000</Text>
                        </View>
                    </View>

                    {/* Result Card 4 */}
                    <View style={styles.resultCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.lotteryIdentity}>
                                <View style={[styles.lottoIcon, { backgroundColor: 'rgba(236, 72, 153, 0.1)' }]}>
                                    <Ionicons name="trophy" size={20} color="#EC4899" />
                                </View>
                                <View style={styles.lottoDetails}>
                                    <Text style={styles.lottoName}>ජය මල්ල</Text>
                                    <Text style={styles.drawDate}>
                                        {activeTab === 'Past Results' ? selectedMockDate : 'Jan 26, 2026'}
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.drawNo}>No. 0932</Text>
                        </View>

                        <View style={styles.ballsRow}>
                            <View style={[styles.ball, styles.ballLetter]}><Text style={styles.ballLetterText}>J</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>19</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>21</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>55</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>72</Text></View>
                        </View>

                        <View style={styles.cardFooter}>
                            <Text style={styles.jackpotLabel}>Next Jackpot</Text>
                            <Text style={styles.jackpotValue}>Rs. 12,000,000</Text>
                        </View>
                    </View>

                    {/* Result Card 5 */}
                    <View style={styles.resultCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.lotteryIdentity}>
                                <View style={[styles.lottoIcon, { backgroundColor: 'rgba(255, 255, 255, 0.1)' }]}>
                                    <Ionicons name="football" size={20} color="#FFFFFF" />
                                </View>
                                <View style={styles.lottoDetails}>
                                    <Text style={styles.lottoName}>Super Ball</Text>
                                    <Text style={styles.drawDate}>
                                        {activeTab === 'Past Results' ? selectedMockDate : 'Jan 26, 2026'}
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.drawNo}>No. 4002</Text>
                        </View>

                        <View style={styles.ballsRow}>
                            <View style={[styles.ball, styles.ballLetter]}><Text style={styles.ballLetterText}>B</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>05</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>18</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>29</Text></View>
                            <View style={[styles.ball, styles.ballNumber]}><Text style={styles.ballNumberText}>44</Text></View>
                        </View>

                        <View style={styles.cardFooter}>
                            <Text style={styles.jackpotLabel}>Next Jackpot</Text>
                            <Text style={styles.jackpotValue}>Rs. 4,500,000</Text>
                        </View>
                    </View>

                </View>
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
        backgroundColor: '#121212',
        zIndex: 100,
        marginBottom: 5,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    pageTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#F5F5F5',
    },
    dateTabs: {
        flexDirection: 'row',
        backgroundColor: '#262626',
        padding: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 8,
    },
    tabActive: {
        backgroundColor: '#10B981',
        shadowColor: '#10B981',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 3,
    },
    tabText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#A3A3A3',
    },
    tabTextActive: {
        color: '#FFFFFF',
    },
    mainContent: {
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    resultsContainer: {
        flexDirection: 'column',
        gap: 16,
        paddingTop: 10,
    },
    resultCard: {
        backgroundColor: '#262626',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
        overflow: 'hidden',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    },
    lotteryIdentity: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    lottoIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    lottoDetails: {
        flexDirection: 'column',
    },
    lottoName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#F5F5F5',
    },
    drawDate: {
        fontSize: 11,
        color: '#A3A3A3',
        marginTop: 2,
    },
    drawNo: {
        fontSize: 11,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingVertical: 2,
        paddingHorizontal: 6,
        borderRadius: 4,
        color: '#F5F5F5',
        fontFamily: 'Courier',
    },
    ballsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 5,
        marginBottom: 15,
    },
    ball: {
        width: 42,
        height: 42,
        borderRadius: 21,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    ballLetter: {
        backgroundColor: '#EF4444',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    ballLetterText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    ballNumber: {
        backgroundColor: '#FACC15',
    },
    ballNumberText: {
        color: '#000000',
        fontSize: 16,
        fontWeight: '700',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
        marginHorizontal: -20,
        marginBottom: -20,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.05)',
    },
    jackpotLabel: {
        fontSize: 11,
        color: '#A3A3A3',
    },
    jackpotValue: {
        fontSize: 13,
        fontWeight: '600',
        color: '#F59E0B',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    calendarModal: {
        width: '85%',
        backgroundColor: '#1E293B',
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    calendarTitle: {
        color: '#F8FAFC',
        fontSize: 18,
        fontWeight: '600',
    },
    calendarGrid: {
        flexDirection: 'column',
        gap: 10,
    },
    calendarRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    calDay: {
        color: '#64748B',
        fontSize: 14,
        fontWeight: '600',
        width: 30,
        textAlign: 'center',
    },
    calDate: {
        color: '#E2E8F0',
        fontSize: 15,
        width: 30,
        textAlign: 'center',
        paddingVertical: 6,
    },
    calDateEmpty: {
        width: 30,
    },
    calDateActive: {
        backgroundColor: '#10B981',
        borderRadius: 15,
        width: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    calDateActiveText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    }
});
