// components/AuthBaseScreen.tsx
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { Stack, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import {
  loginSchema,
  registerSchema,
  type LoginSchema,
  type RegisterSchema,
} from '../../schemas/auth.schema';
import { AuthInput } from '../ui';

const { height } = Dimensions.get('window');

type AuthBaseScreenProps = {
  isSignUp: boolean;
};

export function AuthBaseScreen({ isSignUp }: AuthBaseScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginSchema | RegisterSchema>({
    resolver: zodResolver(isSignUp ? registerSchema : loginSchema),
  });
  function onSubmit(data: LoginSchema | RegisterSchema) {
    // console.log(data);

    router.replace('/(tabs)/home');
  }

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSocialAuth = (provider: string) => {
    console.log(`Authenticate with ${provider}`);
  };

  const handleEmailAuth = () => {
    console.log(`${isSignUp ? 'Sign up' : 'Sign in'} with email`);
    router.replace('/(tabs)/home');
  };

  const handleBackPress = () => {
    router.back();
  };

  const navigateToOtherScreen = () => {
    router.replace(isSignUp ? '/(auth)/login' : '/(auth)/register');
  };
  const goTOTerms = () => {
    router.push('/(auth)/terms');
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#0D0D0D" />
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            style={{ flex: 1 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Background Elements */}
            <View style={styles.backgroundCircle1} />
            <View style={styles.backgroundCircle2} />
            <View style={styles.backgroundGradient} />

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
              <Pressable
                style={styles.backButton}
                accessibilityLabel="Go back"
                accessibilityRole="button"
                onPress={handleBackPress}
              >
                <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
              </Pressable>

              <View style={styles.headerTitle}>
                <View style={styles.logoSmall}>
                  <Ionicons name="musical-notes" size={20} color="#0D0D0D" />
                </View>
                <Text style={styles.appNameSmall}>SoundWave</Text>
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
              {/* Welcome Section */}
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeTitle}>
                  {isSignUp ? 'Create Your Account' : 'Welcome Back'}
                </Text>
                <Text style={styles.welcomeSubtitle}>
                  {isSignUp
                    ? 'Join millions of music lovers worldwide'
                    : 'Sign in to continue your musical journey'}
                </Text>
              </View>

              {/* Social Auth Buttons */}
              <View style={styles.socialButtonsContainer}>
                <Pressable
                  style={({ pressed }) => [
                    styles.socialButton,
                    styles.spotifyButton,
                    pressed && styles.socialButtonPressed,
                  ]}
                  onPress={() => handleSocialAuth('Spotify')}
                  accessibilityLabel="Continue with Spotify"
                  accessibilityRole="button"
                >
                  <FontAwesome name="spotify" size={24} color="#1DB954" />
                  <Text style={styles.socialButtonText}>Continue with Spotify</Text>
                </Pressable>

                <View style={styles.socialRow}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.socialButton,
                      styles.socialButtonSmall,
                      pressed && styles.socialButtonPressed,
                    ]}
                    onPress={() => handleSocialAuth('Google')}
                    accessibilityLabel="Continue with Google"
                    accessibilityRole="button"
                  >
                    <Ionicons name="logo-google" size={24} color="#FFFFFF" />
                  </Pressable>

                  <Pressable
                    style={({ pressed }) => [
                      styles.socialButton,
                      styles.socialButtonSmall,
                      pressed && styles.socialButtonPressed,
                    ]}
                    onPress={() => handleSocialAuth('Apple')}
                    accessibilityLabel="Continue with Apple"
                    accessibilityRole="button"
                  >
                    <Ionicons name="logo-apple" size={24} color="#FFFFFF" />
                  </Pressable>

                  <Pressable
                    style={({ pressed }) => [
                      styles.socialButton,
                      styles.socialButtonSmall,
                      pressed && styles.socialButtonPressed,
                    ]}
                    onPress={() => handleSocialAuth('Facebook')}
                    accessibilityLabel="Continue with Facebook"
                    accessibilityRole="button"
                  >
                    <Ionicons name="logo-facebook" size={24} color="#1877F2" />
                  </Pressable>
                </View>
              </View>

              {/* Divider */}
              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Email Form */}
              <View style={styles.formContainer}>
                {isSignUp && (
                  <AuthInput
                    control={control}
                    name="fullName"
                    inputType="user"
                    placeholder="Full Name"
                    errorMessage={errors.root?.message}
                  />
                )}

                <AuthInput
                  control={control}
                  name="email"
                  inputType="email"
                  placeholder="Email Address"
                  secureTextEntry={false}
                  errorMessage={errors.email?.message}
                />

                <AuthInput
                  control={control}
                  name="password"
                  inputType="password"
                  placeholder="Password"
                  secureTextEntry={true}
                  errorMessage={errors.password?.message}
                />

                {!isSignUp && (
                  <Pressable style={styles.forgotPassword}>
                    <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                  </Pressable>
                )}
              </View>

              {/* Main CTA */}
              <Pressable
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.primaryButtonPressed,
                ]}
                onPress={handleSubmit(onSubmit)}
                accessibilityLabel={isSignUp ? 'Create account' : 'Sign in'}
                accessibilityRole="button"
              >
                <Text style={styles.primaryButtonText}>
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </Text>
                <Ionicons name="arrow-forward" size={20} color="#0D0D0D" />
              </Pressable>

              {/* Toggle Auth Mode */}
              <View style={styles.toggleContainer}>
                <Text style={styles.toggleText}>
                  {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                </Text>
                <Pressable onPress={navigateToOtherScreen}>
                  <Text style={styles.toggleLink}>{isSignUp ? 'Sign In' : 'Sign Up'}</Text>
                </Pressable>
              </View>

              {/* Terms */}
              {isSignUp && (
                <View style={{ alignItems: 'center', marginTop: 12, paddingHorizontal: 20 }}>
                  <Text style={styles.termsText}>
                    By creating an account, you agree to our{' '}
                    <Text style={styles.termsLink} onPress={goTOTerms}>
                      Terms of Service
                    </Text>{' '}
                    and{' '}
                    <Text style={styles.termsLink} onPress={goTOTerms}>
                      Privacy Policy
                    </Text>
                    .
                  </Text>
                </View>
              )}
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

type Styles = {
  container: ViewStyle;
  backgroundCircle1: ViewStyle;
  backgroundCircle2: ViewStyle;
  backgroundGradient: ViewStyle;
  header: ViewStyle;
  backButton: ViewStyle;
  headerTitle: ViewStyle;
  logoSmall: ViewStyle;
  appNameSmall: TextStyle;
  mainContent: ViewStyle;
  welcomeSection: ViewStyle;
  welcomeTitle: TextStyle;
  welcomeSubtitle: TextStyle;
  socialButtonsContainer: ViewStyle;
  socialButton: ViewStyle;
  spotifyButton: ViewStyle;
  socialButtonSmall: ViewStyle;
  socialButtonPressed: ViewStyle;
  socialButtonText: TextStyle;
  socialRow: ViewStyle;
  dividerContainer: ViewStyle;
  dividerLine: ViewStyle;
  dividerText: TextStyle;
  formContainer: ViewStyle;
  inputContainer: ViewStyle;
  inputIcon: TextStyle;
  textInput: TextStyle;
  passwordToggle: ViewStyle;
  forgotPassword: ViewStyle;
  forgotPasswordText: TextStyle;
  primaryButton: ViewStyle;
  primaryButtonPressed: ViewStyle;
  primaryButtonText: TextStyle;
  toggleContainer: ViewStyle;
  toggleText: TextStyle;
  toggleLink: TextStyle;
  termsText: TextStyle;
  termsLink: TextStyle;
};

// Use your existing styles object
const styles = StyleSheet.create<Styles>({
  container: {
    backgroundColor: '#0D0D0D',
    flex: 1,
  },
  backgroundCircle1: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(212, 255, 74, 0.04)',
    top: -50,
    right: -80,
  },
  backgroundCircle2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(212, 255, 74, 0.06)',
    bottom: 50,
    left: -60,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.3,
    backgroundColor: 'rgba(212, 255, 74, 0.02)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#D4FF4A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  appNameSmall: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  mainContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  welcomeSection: {
    marginBottom: 32,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
    lineHeight: 34,
  },
  welcomeSubtitle: {
    color: '#A3A3A3',
    fontSize: 16,
    lineHeight: 22,
  },
  socialButtonsContainer: {
    marginBottom: 24,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  spotifyButton: {
    backgroundColor: 'rgba(29, 185, 84, 0.15)',
    borderColor: 'rgba(29, 185, 84, 0.3)',
  },
  socialButtonSmall: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 16,
  },
  socialButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  socialButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  dividerText: {
    color: '#666',
    fontSize: 14,
    marginHorizontal: 16,
    fontWeight: '500',
  },
  formContainer: {
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingVertical: 14,
    fontWeight: '500',
  },
  passwordToggle: {
    padding: 8,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: -8,
    marginBottom: 8,
  },
  forgotPasswordText: {
    color: '#D4FF4A',
    fontSize: 14,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: '#D4FF4A',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#D4FF4A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  primaryButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  primaryButtonText: {
    color: '#0D0D0D',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 8,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  toggleText: {
    color: '#A3A3A3',
    fontSize: 16,
    marginRight: 8,
  },
  toggleLink: {
    color: '#D4FF4A',
    fontSize: 16,
    fontWeight: '600',
  },
  termsText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  termsLink: {
    color: '#D4FF4A',
    fontWeight: '600',
  },
});
