import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@clerk/clerk-expo';

export default function ProfileScreen() {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const { signOut } = useAuth();

    const handleSignOut = async () => {
        try {
            await signOut();
        } catch (error) {
            console.error("Error signing out:", error);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Profile Header */}
            <View style={styles.profileHeader}>
                <View style={styles.avatarContainer}>
                    <View style={styles.avatarLg}>
                        <Image
                            source={{ uri: 'https://cdn-icons-png.freepik.com/512/180/180658.png' }}
                            style={styles.avatarImg}
                        />
                    </View>
                    <TouchableOpacity style={styles.editBadge} activeOpacity={0.8}>
                        <Ionicons name="pencil" size={14} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
                <Text style={styles.userName}>Nethul Nanayakkara</Text>
                <Text style={styles.userEmail}>nethul@example.com</Text>
            </View>

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                    <Text style={[styles.statVal, { color: '#10B981' }]}>124</Text>
                    <Text style={styles.statLabel}>Tickets</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={[styles.statVal, { color: '#F59E0B' }]}>12</Text>
                    <Text style={styles.statLabel}>Wins</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={[styles.statVal, { color: '#F5F5F5' }]}>10%</Text>
                    <Text style={styles.statLabel}>Luck Rate</Text>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainContent}>

                <Text style={styles.menuTitle}>Account Settings</Text>
                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
                        <View style={styles.menuLeft}>
                            <View style={styles.menuIcon}>
                                <Ionicons name="person" size={18} color="#F5F5F5" />
                            </View>
                            <Text style={styles.menuText}>Personal Info</Text>
                        </View>
                        <View style={styles.menuRight}>
                            <Ionicons name="chevron-forward" size={18} color="#A3A3A3" />
                        </View>
                    </TouchableOpacity>

                    <View style={[styles.menuItem, { borderBottomWidth: 0 }]}>
                        <View style={styles.menuLeft}>
                            <View style={styles.menuIcon}>
                                <Ionicons name="notifications" size={18} color="#F5F5F5" />
                            </View>
                            <Text style={styles.menuText}>Notifications</Text>
                        </View>
                        <View style={styles.menuRight}>
                            <Switch
                                trackColor={{ false: '#404040', true: '#10B981' }}
                                thumbColor={'#FFFFFF'}
                                ios_backgroundColor="#404040"
                                onValueChange={() => setNotificationsEnabled(!notificationsEnabled)}
                                value={notificationsEnabled}
                                style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                            />
                        </View>
                    </View>
                </View>

                <Text style={styles.menuTitle}>App Settings</Text>
                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
                        <View style={styles.menuLeft}>
                            <View style={styles.menuIcon}>
                                <Ionicons name="language" size={18} color="#F5F5F5" />
                            </View>
                            <Text style={styles.menuText}>Language</Text>
                        </View>
                        <View style={styles.menuRight}>
                            <Text style={styles.menuRightText}>English</Text>
                            <Ionicons name="chevron-forward" size={18} color="#A3A3A3" />
                        </View>
                    </TouchableOpacity>

                    <View style={[styles.menuItem, { borderBottomWidth: 0 }]}>
                        <View style={styles.menuLeft}>
                            <View style={styles.menuIcon}>
                                <Ionicons name="moon" size={18} color="#F5F5F5" />
                            </View>
                            <Text style={styles.menuText}>Dark Mode</Text>
                        </View>
                        <View style={styles.menuRight}>
                            <Text style={[styles.menuRightText, { color: '#10B981' }]}>On</Text>
                        </View>
                    </View>
                </View>

                <Text style={styles.menuTitle}>Support</Text>
                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
                        <View style={styles.menuLeft}>
                            <View style={styles.menuIcon}>
                                <Ionicons name="help-circle" size={18} color="#F5F5F5" />
                            </View>
                            <Text style={styles.menuText}>Help & FAQ</Text>
                        </View>
                        <View style={styles.menuRight}>
                            <Ionicons name="chevron-forward" size={18} color="#A3A3A3" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0 }]} activeOpacity={0.7}>
                        <View style={styles.menuLeft}>
                            <View style={styles.menuIcon}>
                                <Ionicons name="shield-checkmark" size={18} color="#F5F5F5" />
                            </View>
                            <Text style={styles.menuText}>Privacy Policy</Text>
                        </View>
                        <View style={styles.menuRight}>
                            <Ionicons name="chevron-forward" size={18} color="#A3A3A3" />
                        </View>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.8} onPress={handleSignOut}>
                    <Ionicons name="log-out-outline" size={20} color="#EF4444" style={{ fontWeight: 'bold' }} />
                    <Text style={styles.logoutBtnText}>Log Out</Text>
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
    profileHeader: {
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
        backgroundColor: '#121212',
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 15,
    },
    avatarLg: {
        width: 90,
        height: 90,
        borderRadius: 45,
        borderWidth: 3,
        borderColor: '#262626',
        overflow: 'hidden',
    },
    avatarImg: {
        width: '100%',
        height: '100%',
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#10B981',
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#121212',
    },
    userName: {
        fontSize: 20,
        fontWeight: '700',
        color: '#F5F5F5',
        marginBottom: 2,
    },
    userEmail: {
        fontSize: 13,
        color: '#A3A3A3',
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 25,
        gap: 12,
    },
    statBox: {
        flex: 1,
        backgroundColor: '#262626',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderRadius: 16,
        alignItems: 'center',
    },
    statVal: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 11,
        color: '#A3A3A3',
    },
    mainContent: {
        paddingHorizontal: 20,
        paddingBottom: 100,
    },
    menuTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#A3A3A3',
        marginBottom: 10,
        marginLeft: 10,
        textTransform: 'uppercase',
    },
    menuGroup: {
        backgroundColor: '#262626',
        borderRadius: 20,
        padding: 10,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    menuIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#F5F5F5',
    },
    menuRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    menuRightText: {
        fontSize: 12,
        color: '#A3A3A3',
    },
    logoutBtn: {
        width: '100%',
        padding: 15,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginBottom: 30,
    },
    logoutBtnText: {
        color: '#EF4444',
        fontWeight: '600',
        fontSize: 14,
    }
});
