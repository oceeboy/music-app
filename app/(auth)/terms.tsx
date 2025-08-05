import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const TermsScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const [scrollY, setScrollY] = useState(0);
  const [isAccepted, setIsAccepted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleAccept = () => {
    setIsAccepted(true);
    console.log('Terms accepted');
    // Navigate back or to next screen
  };

  const handleScroll = (event: any) => {
    const { contentOffset } = event.nativeEvent;
    setScrollY(contentOffset.y);
  };

  function navigateBack() {
    router.back();
  }
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.container}>
        {/* Background Elements */}
        <View style={styles.backgroundCircle1} />
        <View style={styles.backgroundCircle2} />

        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
              backgroundColor: scrollY > 50 ? 'rgba(13, 13, 13, 0.95)' : 'transparent',
            },
          ]}
        >
          <Pressable
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
            onPress={navigateBack}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>

          <Text style={styles.headerTitle}>Terms of Service</Text>

          <View style={styles.headerRight}>
            <Pressable style={styles.shareButton}>
              <Ionicons name="share-outline" size={22} color="#FFFFFF" />
            </Pressable>
          </View>
        </Animated.View>

        {/* Content */}
        <Animated.View
          style={[
            styles.contentContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            {/* Introduction */}
            <View style={styles.introSection}>
              <View style={styles.logoContainer}>
                <View style={styles.logoBackground}>
                  <Ionicons name="musical-notes" size={32} color="#0D0D0D" />
                </View>
                <Text style={styles.appName}>SoundWave</Text>
              </View>

              <Text style={styles.lastUpdated}>Last updated: August 5, 2025</Text>
              <Text style={styles.introText}>
                Welcome to SoundWave! These Terms of Service govern your use of our music streaming
                platform and services. By using SoundWave, you agree to these terms.
              </Text>
            </View>

            {/* Terms Content */}
            <View style={styles.termsContent}>
              {/* Section 1 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
                <Text style={styles.sectionText}>
                  By accessing or using SoundWave's services, you agree to be bound by these Terms
                  of Service and our Privacy Policy. If you do not agree to these terms, please do
                  not use our services.
                </Text>
              </View>

              {/* Section 2 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>2. Description of Service</Text>
                <Text style={styles.sectionText}>
                  SoundWave is a digital music streaming platform that provides:
                </Text>
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>• Access to millions of songs and podcasts</Text>
                  <Text style={styles.bulletItem}>
                    • Personalized playlists and recommendations
                  </Text>
                  <Text style={styles.bulletItem}>• Offline listening capabilities</Text>
                  <Text style={styles.bulletItem}>• Social features and playlist sharing</Text>
                  <Text style={styles.bulletItem}>• High-quality audio streaming</Text>
                </View>
              </View>

              {/* Section 3 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>3. User Accounts</Text>
                <Text style={styles.sectionText}>
                  To access our services, you must create an account. You are responsible for:
                </Text>
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>
                    • Providing accurate and complete information
                  </Text>
                  <Text style={styles.bulletItem}>• Maintaining the security of your account</Text>
                  <Text style={styles.bulletItem}>
                    • All activities that occur under your account
                  </Text>
                  <Text style={styles.bulletItem}>• Notifying us of any unauthorized use</Text>
                </View>
              </View>

              {/* Section 4 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>4. Subscription and Payment</Text>
                <Text style={styles.sectionText}>
                  SoundWave offers both free and premium subscription plans. Premium subscriptions:
                </Text>
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>• Provide ad-free listening experience</Text>
                  <Text style={styles.bulletItem}>• Enable offline downloads</Text>
                  <Text style={styles.bulletItem}>• Offer higher quality audio</Text>
                  <Text style={styles.bulletItem}>• Include unlimited skips</Text>
                </View>
                <Text style={styles.sectionText}>
                  Subscription fees are billed in advance and are non-refundable except as required
                  by law.
                </Text>
              </View>

              {/* Section 5 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>5. User Conduct</Text>
                <Text style={styles.sectionText}>You agree not to:</Text>
                <View style={styles.bulletList}>
                  <Text style={styles.bulletItem}>• Use the service for illegal purposes</Text>
                  <Text style={styles.bulletItem}>• Share your account credentials</Text>
                  <Text style={styles.bulletItem}>
                    • Attempt to circumvent any security measures
                  </Text>
                  <Text style={styles.bulletItem}>• Upload harmful or malicious content</Text>
                  <Text style={styles.bulletItem}>• Violate intellectual property rights</Text>
                </View>
              </View>

              {/* Section 6 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>6. Content and Intellectual Property</Text>
                <Text style={styles.sectionText}>
                  All content on SoundWave, including music, artwork, and software, is protected by
                  copyright and other intellectual property laws. You may not reproduce, distribute,
                  or create derivative works without permission.
                </Text>
              </View>

              {/* Section 7 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>7. Privacy and Data</Text>
                <Text style={styles.sectionText}>
                  Your privacy is important to us. Our Privacy Policy explains how we collect, use,
                  and protect your information. By using SoundWave, you consent to our data
                  practices as described in our Privacy Policy.
                </Text>
              </View>

              {/* Section 8 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>8. Termination</Text>
                <Text style={styles.sectionText}>
                  We may suspend or terminate your account at any time for violation of these terms.
                  You may cancel your account at any time through your account settings.
                </Text>
              </View>

              {/* Section 9 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>9. Disclaimers and Limitations</Text>
                <Text style={styles.sectionText}>
                  SoundWave is provided "as is" without warranties. We are not liable for any
                  indirect, incidental, or consequential damages arising from your use of the
                  service.
                </Text>
              </View>

              {/* Section 10 */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>10. Contact Information</Text>
                <Text style={styles.sectionText}>
                  If you have questions about these Terms of Service, please contact us at:
                </Text>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactItem}>📧 legal@soundwave.com</Text>
                  <Text style={styles.contactItem}>📞 +1 (555) 123-4567</Text>
                  <Text style={styles.contactItem}>📍 123 Music Street, Audio City, AC 12345</Text>
                </View>
              </View>
            </View>

            {/* Bottom spacing */}
            <View style={{ height: 120 }} />
          </ScrollView>
        </Animated.View>

        {/* Bottom Action Bar */}
        <View style={styles.bottomBar}>
          <View style={styles.checkboxContainer}>
            <Pressable
              style={[styles.checkbox, isAccepted && styles.checkboxChecked]}
              onPress={() => setIsAccepted(!isAccepted)}
              accessibilityLabel="Accept terms of service"
              accessibilityRole="checkbox"
            >
              {isAccepted && <Ionicons name="checkmark" size={16} color="#0D0D0D" />}
            </Pressable>
            <Text style={styles.checkboxText}>I have read and agree to the Terms of Service</Text>
          </View>

          <Pressable
            style={[styles.acceptButton, !isAccepted && styles.acceptButtonDisabled]}
            onPress={handleAccept}
            disabled={!isAccepted}
            accessibilityLabel="Accept and continue"
            accessibilityRole="button"
          >
            <Text style={[styles.acceptButtonText, !isAccepted && styles.acceptButtonTextDisabled]}>
              Accept & Continue
            </Text>
            <Ionicons name="arrow-forward" size={20} color={isAccepted ? '#0D0D0D' : '#666'} />
          </Pressable>
        </View>
      </SafeAreaView>
    </>
  );
};

type Styles = {
  container: ViewStyle;
  backgroundCircle1: ViewStyle;
  backgroundCircle2: ViewStyle;
  header: ViewStyle;
  backButton: ViewStyle;
  headerTitle: TextStyle;
  headerRight: ViewStyle;
  shareButton: ViewStyle;
  contentContainer: ViewStyle;
  scrollView: ViewStyle;
  introSection: ViewStyle;
  logoContainer: ViewStyle;
  logoBackground: ViewStyle;
  appName: TextStyle;
  lastUpdated: TextStyle;
  introText: TextStyle;
  termsContent: ViewStyle;
  section: ViewStyle;
  sectionTitle: TextStyle;
  sectionText: TextStyle;
  bulletList: ViewStyle;
  bulletItem: TextStyle;
  contactInfo: ViewStyle;
  contactItem: TextStyle;
  bottomBar: ViewStyle;
  checkboxContainer: ViewStyle;
  checkbox: ViewStyle;
  checkboxChecked: ViewStyle;
  checkboxText: TextStyle;
  acceptButton: ViewStyle;
  acceptButtonDisabled: ViewStyle;
  acceptButtonText: TextStyle;
  acceptButtonTextDisabled: TextStyle;
};

const styles = StyleSheet.create<Styles>({
  container: {
    backgroundColor: '#0D0D0D',
    flex: 1,
  },
  backgroundCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(212, 255, 74, 0.03)',
    top: -50,
    right: -50,
  },
  backgroundCircle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(212, 255, 74, 0.05)',
    bottom: 200,
    left: -40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  headerRight: {
    width: 40,
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  introSection: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 32,
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoBackground: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D4FF4A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
  lastUpdated: {
    color: '#A3A3A3',
    fontSize: 14,
    marginBottom: 16,
  },
  introText: {
    color: '#E5E5E5',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  termsContent: {
    paddingHorizontal: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: '#D4FF4A',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  sectionText: {
    color: '#E5E5E5',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  bulletList: {
    marginLeft: 8,
    marginBottom: 12,
  },
  bulletItem: {
    color: '#C4C4C4',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 4,
  },
  contactInfo: {
    backgroundColor: 'rgba(212, 255, 74, 0.08)',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 255, 74, 0.2)',
  },
  contactItem: {
    color: '#E5E5E5',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
  bottomBar: {
    backgroundColor: 'rgba(13, 13, 13, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 32,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: '#D4FF4A',
    borderColor: '#D4FF4A',
  },
  checkboxText: {
    color: '#E5E5E5',
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  acceptButton: {
    backgroundColor: '#D4FF4A',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#D4FF4A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  acceptButtonDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    shadowOpacity: 0,
    elevation: 0,
  },
  acceptButtonText: {
    color: '#0D0D0D',
    fontSize: 16,
    fontWeight: '700',
    marginRight: 8,
  },
  acceptButtonTextDisabled: {
    color: '#666',
  },
});

export default TermsScreen;
