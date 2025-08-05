import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const OnBoarding = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous pulse animation for the main button
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => pulse.stop();
  }, []);

  const router = useRouter();
  const handleButtonPress = () => {
    router.push('/(auth)/register'); // Navigate to the home screen
    // Navigate to the next screen or perform an action
  };
  const goTOlogin = () => {
    router.push('/(auth)/login'); // Navigate to the login screen
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.container}>
        {/* Background gradient circles */}
        <View style={styles.backgroundCircle1} />
        <View style={styles.backgroundCircle2} />
        <View style={styles.backgroundCircle3} />

        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <View style={styles.logoBackground}>
              <Ionicons name="musical-notes" size={28} color="#0D0D0D" />
            </View>
            <Text style={styles.appName}>SoundWave</Text>
          </View>
        </Animated.View>

        {/* Main Content */}
        <Animated.View
          style={[
            styles.mainContent,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Hero Section */}
          <View style={styles.heroSection}>
            <View style={styles.musicIconContainer}>
              <View style={styles.musicIconBackground}>
                <Ionicons name="headset" size={64} color="#D4FF4A" />
              </View>
              <View style={styles.soundWaves}>
                <View style={[styles.wave, styles.wave1]} />
                <View style={[styles.wave, styles.wave2]} />
                <View style={[styles.wave, styles.wave3]} />
              </View>
            </View>

            <Text style={styles.welcomeTitle}>Welcome to Your Music Universe</Text>
            <Text style={styles.welcomeSubtitle}>
              Discover, stream, and enjoy millions of songs with crystal clear sound quality
            </Text>
          </View>

          {/* Feature Pills */}
          <View style={styles.featuresContainer}>
            <View style={styles.featurePill}>
              <Ionicons name="infinite" size={20} color="#D4FF4A" />
              <Text style={styles.featureText}>Unlimited Streaming</Text>
            </View>
            <View style={styles.featurePill}>
              <Ionicons name="download" size={20} color="#D4FF4A" />
              <Text style={styles.featureText}>Offline Listening</Text>
            </View>
            <View style={styles.featurePill}>
              <Ionicons name="people" size={20} color="#D4FF4A" />
              <Text style={styles.featureText}>Social Playlists</Text>
            </View>
          </View>
        </Animated.View>

        {/* Bottom CTA Section */}
        <Animated.View
          style={[
            styles.bottomSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.primaryButtonPressed,
              ]}
              accessibilityLabel="Start your musical journey"
              accessibilityRole="button"
              onPress={handleButtonPress}
            >
              <View style={styles.buttonContent}>
                <Text style={styles.primaryButtonText}>Start Your Journey</Text>
                <Ionicons name="arrow-forward" size={24} color="#0D0D0D" />
              </View>
            </Pressable>
          </Animated.View>

          <Pressable
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.secondaryButtonPressed,
            ]}
            accessibilityLabel="Sign in to existing account"
            accessibilityRole="button"
            onPress={goTOlogin}
          >
            <Text style={styles.secondaryButtonText}>Already have an account?</Text>
          </Pressable>

          {/* Bottom indicator */}
          <View style={styles.bottomIndicator}>
            <View style={styles.indicatorDot} />
            <View style={[styles.indicatorDot, styles.activeDot]} />
            <View style={styles.indicatorDot} />
          </View>
        </Animated.View>
      </SafeAreaView>
    </>
  );
};

type Styles = {
  container: ViewStyle;
  backgroundCircle1: ViewStyle;
  backgroundCircle2: ViewStyle;
  backgroundCircle3: ViewStyle;
  header: ViewStyle;
  logoContainer: ViewStyle;
  logoBackground: ViewStyle;
  appName: TextStyle;
  mainContent: ViewStyle;
  heroSection: ViewStyle;
  musicIconContainer: ViewStyle;
  musicIconBackground: ViewStyle;
  soundWaves: ViewStyle;
  wave: ViewStyle;
  wave1: ViewStyle;
  wave2: ViewStyle;
  wave3: ViewStyle;
  welcomeTitle: TextStyle;
  welcomeSubtitle: TextStyle;
  featuresContainer: ViewStyle;
  featurePill: ViewStyle;
  featureText: TextStyle;
  bottomSection: ViewStyle;
  primaryButton: ViewStyle;
  primaryButtonPressed: ViewStyle;
  buttonContent: ViewStyle;
  primaryButtonText: TextStyle;
  secondaryButton: ViewStyle;
  secondaryButtonPressed: ViewStyle;
  secondaryButtonText: TextStyle;
  bottomIndicator: ViewStyle;
  indicatorDot: ViewStyle;
  activeDot: ViewStyle;
};

const styles = StyleSheet.create<Styles>({
  container: {
    backgroundColor: '#0D0D0D',
    flex: 1,
    position: 'relative',
  },
  backgroundCircle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(212, 255, 74, 0.05)',
    top: -100,
    right: -100,
  },
  backgroundCircle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(212, 255, 74, 0.08)',
    bottom: 100,
    left: -50,
  },
  backgroundCircle3: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    top: height * 0.4,
    right: -30,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBackground: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#D4FF4A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  musicIconContainer: {
    position: 'relative',
    marginBottom: 32,
  },
  musicIconBackground: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(212, 255, 74, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(212, 255, 74, 0.3)',
  },
  soundWaves: {
    position: 'absolute',
    width: 160,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    top: -20,
    left: -20,
  },
  wave: {
    position: 'absolute',
    borderWidth: 2,
    borderRadius: 80,
    borderColor: 'rgba(212, 255, 74, 0.2)',
  },
  wave1: {
    width: 140,
    height: 140,
  },
  wave2: {
    width: 160,
    height: 160,
  },
  wave3: {
    width: 180,
    height: 180,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 38,
  },
  welcomeSubtitle: {
    color: '#A3A3A3',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
  },
  featurePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(212, 255, 74, 0.2)',
    flex: 1,
    minWidth: 100,
  },
  featureText: {
    color: '#E5E5E5',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 8,
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#D4FF4A',
    borderRadius: 28,
    paddingVertical: 18,
    paddingHorizontal: 32,
    marginBottom: 16,
    shadowColor: '#D4FF4A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  primaryButtonPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#0D0D0D',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 12,
    letterSpacing: 0.5,
  },
  secondaryButton: {
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  secondaryButtonPressed: {
    opacity: 0.7,
  },
  secondaryButtonText: {
    color: '#A3A3A3',
    fontSize: 16,
    fontWeight: '500',
    textDecorationLine: 'underline',
  },
  bottomIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  activeDot: {
    backgroundColor: '#D4FF4A',
    width: 24,
    borderRadius: 12,
  },
});

export default OnBoarding;
