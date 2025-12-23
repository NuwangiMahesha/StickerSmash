import { Link } from "expo-router";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");

export default function Index() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Premium Hero Section */}
      <View style={styles.premiumHeader}>
        <View style={styles.backgroundGradient} />
        <View style={styles.heroContent}>
          <Text style={styles.brandBadge}>⭐ Premium Creator Suite</Text>
          <Text style={styles.heroTitle}>Sticker Smash</Text>
          <Text style={styles.heroSubtitle}>Professional Sticker Design Platform</Text>
          <Text style={styles.heroDescription}>
            Unleash your creativity with industry-leading design tools
          </Text>
        </View>
      </View>

      {/* Welcome Card */}
      <View style={styles.welcomeCard}>
        <View style={styles.welcomeIcon}>
          <Text style={styles.welcomeEmoji}>👋</Text>
        </View>
        <Text style={styles.welcomeTitle}>Welcome Back, Nungi</Text>
        <Text style={styles.welcomeText}>
          Your creative workspace is fully equipped. Design, innovate, and bring your ideas to life with our advanced tools.
        </Text>
        <View style={styles.welcomeStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statName}>Projects</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>48</Text>
            <Text style={styles.statName}>Designs</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>2.3K</Text>
            <Text style={styles.statName}>Followers</Text>
          </View>
        </View>
      </View>

      {/* Premium Features Grid */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionHeader}>Core Features</Text>
        
        <View style={styles.featuresGrid}>
          <View style={[styles.featureCard, styles.featureCard1]}>
            <View style={styles.featureIconBox}>
              <Text style={styles.featureEmoji}>🖌️</Text>
            </View>
            <Text style={styles.featureTitle}>Advanced Designer</Text>
            <Text style={styles.featureDesc}>Professional-grade tools</Text>
          </View>

          <View style={[styles.featureCard, styles.featureCard2]}>
            <View style={styles.featureIconBox}>
              <Text style={styles.featureEmoji}>🎭</Text>
            </View>
            <Text style={styles.featureTitle}>Custom Templates</Text>
            <Text style={styles.featureDesc}>Pre-made designs</Text>
          </View>

          <View style={[styles.featureCard, styles.featureCard3]}>
            <View style={styles.featureIconBox}>
              <Text style={styles.featureEmoji}>⚡</Text>
            </View>
            <Text style={styles.featureTitle}>Lightning Fast</Text>
            <Text style={styles.featureDesc}>Real-time rendering</Text>
          </View>

          <View style={[styles.featureCard, styles.featureCard4]}>
            <View style={styles.featureIconBox}>
              <Text style={styles.featureEmoji}>📤</Text>
            </View>
            <Text style={styles.featureTitle}>Easy Sharing</Text>
            <Text style={styles.featureDesc}>Multi-platform export</Text>
          </View>
        </View>
      </View>

      {/* Premium Section */}
      <View style={styles.premiumSection}>
        <Text style={styles.premiumTitle}>Upgrade to Pro</Text>
        <Text style={styles.premiumDesc}>
          Unlock unlimited designs, cloud storage, and premium support
        </Text>
        <View style={styles.featureList}>
          <Text style={styles.featureItem}>✓ Unlimited Projects</Text>
          <Text style={styles.featureItem}>✓ Cloud Backup</Text>
          <Text style={styles.featureItem}>✓ Priority Support</Text>
          <Text style={styles.featureItem}>✓ Advanced Analytics</Text>
        </View>
      </View>

      {/* Call to Action */}
      <View style={styles.ctaSection}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Start Creating Now</Text>
        </TouchableOpacity>

        <Link href={"/about"} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Learn More</Text>
        </Link>
      </View>

      {/* Trust Section */}
      <View style={styles.trustSection}>
        <Text style={styles.trustTitle}>Trusted By Creators</Text>
        <View style={styles.statsRow}>
          <View style={styles.trustCard}>
            <Text style={styles.trustNumber}>50K+</Text>
            <Text style={styles.trustLabel}>Active Users</Text>
          </View>
          <View style={styles.trustCard}>
            <Text style={styles.trustNumber}>1M+</Text>
            <Text style={styles.trustLabel}>Designs Created</Text>
          </View>
          <View style={styles.trustCard}>
            <Text style={styles.trustNumber}>⭐ 4.9</Text>
            <Text style={styles.trustLabel}>App Rating</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerBrand}>© 2024 Sticker Smash</Text>
        <Text style={styles.footerText}>Professional Design Made Simple</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  premiumHeader: {
    position: "relative",
    paddingVertical: 48,
    paddingHorizontal: 20,
    overflow: "hidden",
  },
  backgroundGradient: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#667eea",
    opacity: 0.95,
  },
  heroContent: {
    position: "relative",
    alignItems: "center",
  },
  brandBadge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#fff",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 18,
    color: "#E8EAFF",
    fontWeight: "500",
    marginBottom: 12,
  },
  heroDescription: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    marginHorizontal: 20,
  },
  welcomeCard: {
    marginHorizontal: 16,
    marginTop: -24,
    marginBottom: 32,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#667eea",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  welcomeIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: "#F0F3FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  welcomeEmoji: {
    fontSize: 36,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    color: "#4A5568",
    lineHeight: 22,
    marginBottom: 20,
  },
  welcomeStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#E8EAFF",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#667eea",
  },
  statName: {
    fontSize: 12,
    color: "#7C8DAA",
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: "#E8EAFF",
  },
  featuresSection: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  sectionHeader: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 20,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  featureCard: {
    width: (width - 48) / 2,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    alignItems: "center",
  },
  featureCard1: {
    backgroundColor: "#E8F0FF",
  },
  featureCard2: {
    backgroundColor: "#FFF0E8",
  },
  featureCard3: {
    backgroundColor: "#E8FFF0",
  },
  featureCard4: {
    backgroundColor: "#FFE8F0",
  },
  featureIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1A1A2E",
    textAlign: "center",
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 12,
    color: "#7C8DAA",
    textAlign: "center",
  },
  premiumSection: {
    marginHorizontal: 16,
    marginBottom: 32,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    borderWidth: 2,
    borderColor: "#667eea",
    shadowColor: "#667eea",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  premiumTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#667eea",
    marginBottom: 8,
  },
  premiumDesc: {
    fontSize: 14,
    color: "#4A5568",
    marginBottom: 16,
    lineHeight: 21,
  },
  featureList: {
    gap: 10,
  },
  featureItem: {
    fontSize: 14,
    color: "#1A1A2E",
    fontWeight: "500",
  },
  ctaSection: {
    paddingHorizontal: 16,
    marginBottom: 32,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: "#667eea",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#667eea",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  secondaryButton: {
    backgroundColor: "#fff",
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#667eea",
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#667eea",
  },
  trustSection: {
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  trustTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  trustCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  trustNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#667eea",
    marginBottom: 4,
  },
  trustLabel: {
    fontSize: 12,
    color: "#7C8DAA",
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 32,
  },
  footerBrand: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1A1A2E",
    marginBottom: 4,
  },
  footerText: {
    fontSize: 12,
    color: "#7C8DAA",
  },
});