import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';

export default function HelpScreen() {
    const router = useRouter();
    const { t } = useTranslation();

    const faqs = [
        { q: t('help.q1'), a: t('help.a1') },
        { q: t('help.q2'), a: t('help.a2') },
        { q: t('help.q3'), a: t('help.a3') },
        { q: t('help.q4'), a: t('help.a4') }
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
                    <Ionicons name="arrow-back" size={24} color="#F5F5F5" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{t('profile.helpFaq') || "Help & FAQ"}</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>{t('help.faqTitle')}</Text>

                {faqs.map((faq, index) => (
                    <View key={index} style={styles.faqCard}>
                        <Text style={styles.question}>{faq.q}</Text>
                        <Text style={styles.answer}>{faq.a}</Text>
                    </View>
                ))}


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
        paddingBottom: 40,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#F5F5F5',
        marginBottom: 20,
    },
    faqCard: {
        backgroundColor: '#262626',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
    },
    question: {
        fontSize: 15,
        fontWeight: '600',
        color: '#F5F5F5',
        marginBottom: 8,
    },
    answer: {
        fontSize: 14,
        color: '#A3A3A3',
        lineHeight: 20,
    },
    supportBox: {
        marginTop: 30,
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(16, 185, 129, 0.2)',
    },
    supportTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#F5F5F5',
        marginTop: 12,
        marginBottom: 6,
    },
    supportDesc: {
        fontSize: 13,
        color: '#A3A3A3',
        textAlign: 'center',
        marginBottom: 20,
    },
    contactBtn: {
        backgroundColor: '#10B981',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
    },
    contactBtnText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 14,
    }
});
