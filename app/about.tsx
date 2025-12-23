import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const About = () => {
    const handleContactPress = () => {
        Linking.openURL('mailto:support@stickersmash.com?subject=Customer%20Inquiry');
    };

    const handleReportIssuePress = () => {
        Linking.openURL('https://github.com/your-repo/issues/new');
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Premium Header */}
            <View style={styles.premiumHeader}>
                <View style={styles.headerBackground} />
                <View style={styles.headerContent}>
                    <Text style={styles.brandIcon}>🎨</Text>
                    <Text style={styles.headerTitle}>About Sticker Smash</Text>
                    <Text style={styles.headerSubtitle}>Professional Design Platform for Creators</Text>
                </View>
            </View>

            {/* Mission Section */}
            <View style={styles.missionCard}>
                <Text style={styles.missionEmoji}>🎯</Text>
                <Text style={styles.sectionTitle}>Our Mission</Text>
                <Text style={styles.missionText}>
                    We believe everyone deserves professional design tools. Sticker Smash empowers creators worldwide to bring their imagination to life with cutting-edge technology and intuitive design.
                </Text>
            </View>

            {/* Why Choose Us */}
            <View style={styles.whySection}>
                <Text style={styles.sectionTitle}>Why Choose Us</Text>
                
                <View style={styles.benefitCard}>
                    <Text style={styles.benefitIcon}>⚡</Text>
                    <View style={styles.benefitContent}>
                        <Text style={styles.benefitTitle}>Lightning Fast</Text>
                        <Text style={styles.benefitDesc}>Real-time rendering and instant exports</Text>
                    </View>
                </View>

                <View style={styles.benefitCard}>
                    <Text style={styles.benefitIcon}>🛡️</Text>
                    <View style={styles.benefitContent}>
                        <Text style={styles.benefitTitle}>Secure & Private</Text>
                        <Text style={styles.benefitDesc}>Your designs are encrypted and protected</Text>
                    </View>
                </View>

                <View style={styles.benefitCard}>
                    <Text style={styles.benefitIcon}>🌍</Text>
                    <View style={styles.benefitContent}>
                        <Text style={styles.benefitTitle}>Global Community</Text>
                        <Text style={styles.benefitDesc}>Connect with creators from around the world</Text>
                    </View>
                </View>

                <View style={styles.benefitCard}>
                    <Text style={styles.benefitIcon}>📚</Text>
                    <View style={styles.benefitContent}>
                        <Text style={styles.benefitTitle}>Learn & Grow</Text>
                        <Text style={styles.benefitDesc}>Access tutorials and expert resources</Text>
                    </View>
                </View>
            </View>

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                    <Text style={styles.statEmoji}>👥</Text>
                    <Text style={styles.statNumber}>50K+</Text>
                    <Text style={styles.statLabel}>Active Users</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statEmoji}>🎨</Text>
                    <Text style={styles.statNumber}>1M+</Text>
                    <Text style={styles.statLabel}>Designs Created</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statEmoji}>⭐</Text>
                    <Text style={styles.statNumber}>4.9</Text>
                    <Text style={styles.statLabel}>App Rating</Text>
                </View>
            </View>

            {/* Support Section */}
            <View style={styles.supportSection}>
                <Text style={styles.supportTitle}>Get Support</Text>
                <Text style={styles.supportDesc}>We're here to help you succeed</Text>

                <TouchableOpacity 
                    style={[styles.supportCard, styles.contactCardStyle]} 
                    onPress={handleContactPress}
                    activeOpacity={0.8}
                >
                    <Text style={styles.supportEmoji}>💬</Text>
                    <View style={styles.supportContent}>
                        <Text style={styles.supportCardTitle}>Contact Support</Text>
                        <Text style={styles.supportCardDesc}>Questions? Our team responds within 24 hours</Text>
                    </View>
                    <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.supportCard, styles.issueCardStyle]} 
                    onPress={handleReportIssuePress}
                    activeOpacity={0.8}
                >
                    <Text style={styles.supportEmoji}>🐛</Text>
                    <View style={styles.supportContent}>
                        <Text style={styles.supportCardTitle}>Report a Bug</Text>
                        <Text style={styles.supportCardDesc}>Help us improve the platform</Text>
                    </View>
                    <Text style={styles.arrow}>→</Text>
                </TouchableOpacity>
            </View>

            {/* Contact Info */}
            <View style={styles.contactSection}>
                <Text style={styles.contactTitle}>Contact Information</Text>
                <View style={styles.contactInfo}>
                    <Text style={styles.contactLabel}>📧 Email</Text>
                    <Text style={styles.contactValue}>support@stickersmash.com</Text>
                </View>
                <View style={styles.contactInfo}>
                    <Text style={styles.contactLabel}>🌐 Website</Text>
                    <Text style={styles.contactValue}>www.stickersmash.com</Text>
                </View>
                <View style={styles.contactInfo}>
                    <Text style={styles.contactLabel}>📱 Social</Text>
                    <Text style={styles.contactValue}>@stickersmash on all platforms</Text>
                </View>
            </View>

            {/* CTA Button */}
            <TouchableOpacity style={styles.ctaButton}>
                <Text style={styles.ctaButtonText}>Explore More Features</Text>
            </TouchableOpacity>

            {/* Footer */}
            <View style={styles.footer}>
                <Text style={styles.footerTitle}>Sticker Smash</Text>
                <Text style={styles.footerText}>Creating Amazing Design Experiences</Text>
                <Text style={styles.footerVersion}>v1.0.0 © 2024</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    premiumHeader: {
        position: 'relative',
        paddingVertical: 40,
        paddingHorizontal: 20,
        overflow: 'hidden',
        marginBottom: 24,
    },
    headerBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#667eea',
        opacity: 0.95,
    },
    headerContent: {
        position: 'relative',
        alignItems: 'center',
    },
    brandIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    headerTitle: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
    },
    missionCard: {
        marginHorizontal: 16,
        marginBottom: 32,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
        elevation: 4,
    },
    missionEmoji: {
        fontSize: 40,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1A1A2E',
        marginBottom: 12,
        textAlign: 'center',
    },
    missionText: {
        fontSize: 15,
        color: '#4A5568',
        textAlign: 'center',
        lineHeight: 24,
    },
    whySection: {
        paddingHorizontal: 16,
        marginBottom: 32,
    },
    benefitCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        alignItems: 'flex-start',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    benefitIcon: {
        fontSize: 32,
        marginRight: 16,
        marginTop: 4,
    },
    benefitContent: {
        flex: 1,
    },
    benefitTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A2E',
        marginBottom: 4,
    },
    benefitDesc: {
        fontSize: 13,
        color: '#7C8DAA',
        lineHeight: 19,
    },
    statsGrid: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        marginBottom: 32,
        gap: 12,
    },
    statBox: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    statEmoji: {
        fontSize: 32,
        marginBottom: 8,
    },
    statNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#667eea',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: '#7C8DAA',
        textAlign: 'center',
    },
    supportSection: {
        paddingHorizontal: 16,
        marginBottom: 32,
    },
    supportTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1A1A2E',
        marginBottom: 8,
    },
    supportDesc: {
        fontSize: 14,
        color: '#7C8DAA',
        marginBottom: 20,
    },
    supportCard: {
        flexDirection: 'row',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
    },
    contactCardStyle: {
        backgroundColor: '#E8F0FF',
        borderLeftWidth: 4,
        borderLeftColor: '#667eea',
    },
    issueCardStyle: {
        backgroundColor: '#FFF0E8',
        borderLeftWidth: 4,
        borderLeftColor: '#FF9800',
    },
    supportEmoji: {
        fontSize: 36,
        marginRight: 12,
    },
    supportContent: {
        flex: 1,
    },
    supportCardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A2E',
        marginBottom: 4,
    },
    supportCardDesc: {
        fontSize: 13,
        color: '#7C8DAA',
    },
    arrow: {
        fontSize: 20,
        color: '#667eea',
        marginLeft: 8,
    },
    contactSection: {
        paddingHorizontal: 16,
        marginBottom: 32,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    contactTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1A1A2E',
        marginBottom: 16,
    },
    contactInfo: {
        marginBottom: 16,
    },
    contactLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#7C8DAA',
        marginBottom: 4,
    },
    contactValue: {
        fontSize: 15,
        color: '#1A1A2E',
        fontWeight: '500',
    },
    ctaButton: {
        marginHorizontal: 16,
        marginBottom: 32,
        backgroundColor: '#667eea',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 6,
    },
    ctaButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 32,
        marginBottom: 20,
    },
    footerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A2E',
        marginBottom: 4,
    },
    footerText: {
        fontSize: 14,
        color: '#7C8DAA',
        marginBottom: 8,
    },
    footerVersion: {
        fontSize: 12,
        color: '#A0AEC0',
    },
});

export default About;