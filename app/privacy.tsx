import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';

export default function PrivacyScreen() {
    const router = useRouter();
    const { t } = useTranslation();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />
            
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
                    <Ionicons name="arrow-back" size={24} color="#F5F5F5" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{t('profile.privacyPolicy') || "Privacy Policy"}</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                <Text style={styles.lastUpdated}>{t('privacy.lastUpdated')}</Text>
                
                <Text style={styles.heading}>{t('privacy.h1')}</Text>
                <Text style={styles.paragraph}>
                    {t('privacy.p1')}
                </Text>

                <Text style={styles.heading}>{t('privacy.h2')}</Text>
                <Text style={styles.paragraph}>
                    {t('privacy.p2')}
                </Text>

                <Text style={styles.heading}>{t('privacy.h3')}</Text>
                <Text style={styles.paragraph}>
                    {t('privacy.p3')}
                </Text>

                <Text style={styles.heading}>{t('privacy.h4')}</Text>
                <Text style={styles.paragraph}>
                    {t('privacy.p4')}
                </Text>

                <Text style={styles.heading}>{t('privacy.h5')}</Text>
                <Text style={styles.paragraph}>
                    {t('privacy.p5')}
                </Text>

                <View style={{ height: 40 }} />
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    },
    backBtn: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#F5F5F5',
    },
    content: {
        padding: 20,
    },
    lastUpdated: {
        fontSize: 13,
        color: '#10B981',
        marginBottom: 20,
        fontWeight: '500',
    },
    heading: {
        fontSize: 18,
        fontWeight: '700',
        color: '#F5F5F5',
        marginBottom: 10,
        marginTop: 15,
    },
    paragraph: {
        fontSize: 15,
        color: '#A3A3A3',
        lineHeight: 22,
        marginBottom: 10,
    }
});
