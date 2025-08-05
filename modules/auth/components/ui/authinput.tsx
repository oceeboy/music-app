import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
  type RegisterOptions,
} from 'react-hook-form';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type KeyboardTypeOptions,
  type TextInputProps,
} from 'react-native';

// Icon mapping for different input types
const getIconForInputType = (type: string): keyof typeof Ionicons.glyphMap => {
  const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
    email: 'mail-outline',
    password: 'lock-closed-outline',
    phone: 'call-outline',
    search: 'search-outline',
    user: 'person-outline',
    text: 'create-outline',
  };
  return iconMap[type] || 'create-outline';
};

interface FormFieldProps<TFieldValues extends FieldValues = FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  placeholder?: string;
  label?: string;
  rules?: RegisterOptions<TFieldValues, FieldPath<TFieldValues>>;
  multiline?: boolean;
  errorMessage?: string;
  required?: boolean;
  secureTextEntry?: boolean;
  textParseInt?: boolean;
  inputType?: 'email' | 'password' | 'phone' | 'search' | 'user' | 'text';
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoComplete?: TextInputProps['autoComplete'];
  maxLength?: number;
  editable?: boolean;
  inputProps?: Partial<TextInputProps>;
}

export function AuthInput<TFieldValues extends FieldValues = FieldValues>({
  control,
  name,
  placeholder,
  label,
  rules = {},
  multiline = false,
  errorMessage,
  required = false,
  secureTextEntry = false,
  textParseInt = false,
  inputType = 'text',
  keyboardType,
  autoCapitalize = 'none',
  autoComplete,
  maxLength,
  editable = true,
  inputProps = {},
}: FormFieldProps<TFieldValues>) {
  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = useRef(new Animated.Value(0)).current;

  const finalRules = {
    ...rules,
    ...(required && !rules.required ? { required: 'This field is required' } : {}),
  };

  const handleFocus = () => {
    setIsFocused(true);
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.timing(animatedValue, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255, 255, 255, 0.1)', '#A3C837'],
  });

  const iconColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['#A3A3A3', '#3B82F6'],
  });

  // Determine keyboard type based on input type
  const getKeyboardType = (): KeyboardTypeOptions => {
    if (keyboardType) return keyboardType;

    switch (inputType) {
      case 'email':
        return 'email-address';
      case 'phone':
        return 'phone-pad';
      default:
        return textParseInt ? 'numeric' : 'default';
    }
  };

  // Determine auto-complete type
  const getAutoComplete = (): TextInputProps['autoComplete'] => {
    if (autoComplete) return autoComplete;

    switch (inputType) {
      case 'email':
        return 'email';
      case 'password':
        return 'password';
      case 'phone':
        return 'tel';
      case 'user':
        return 'username';
      default:
        return 'off';
    }
  };

  return (
    <Controller
      control={control}
      name={name}
      rules={finalRules}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={styles.container}>
          {label && (
            <Text style={[styles.label, required && styles.requiredLabel]}>
              {label}
              {required && <Text style={styles.asterisk}> *</Text>}
            </Text>
          )}

          <Animated.View
            style={[
              styles.inputContainer,
              { borderColor },
              error && styles.errorContainer,
              !editable && styles.disabledContainer,
              multiline && styles.multilineContainer,
            ]}
          >
            <Animated.View style={styles.iconContainer}>
              <Ionicons
                name={getIconForInputType(inputType)}
                size={20}
                color={error ? '#EF4444' : isFocused ? '#A3C837' : '#A3A3A3'}
              />
            </Animated.View>

            <TextInput
              placeholder={placeholder}
              placeholderTextColor="#666"
              value={value ? String(value) : ''}
              style={[
                styles.textInput,
                multiline && styles.multilineInput,
                !editable && styles.disabledInput,
              ]}
              onChangeText={(text: string) => {
                const parsed = textParseInt ? parseInt(text) || 0 : text;
                onChange(parsed);
              }}
              onBlur={e => {
                handleBlur();
                onBlur();
              }}
              onFocus={handleFocus}
              multiline={multiline}
              numberOfLines={multiline ? 4 : 1}
              secureTextEntry={secureTextEntry && !isPasswordVisible}
              keyboardType={getKeyboardType()}
              autoCapitalize={autoCapitalize}
              autoComplete={getAutoComplete()}
              autoCorrect={false}
              maxLength={maxLength}
              editable={editable}
              accessibilityLabel={label || placeholder}
              accessibilityHint={error ? `Error: ${error.message}` : undefined}
              testID={`input-${String(name)}`}
              {...inputProps}
            />

            {secureTextEntry && (
              <Pressable
                onPress={() => setPasswordVisible(!isPasswordVisible)}
                style={styles.passwordToggle}
                accessibilityLabel={isPasswordVisible ? 'Hide password' : 'Show password'}
                accessibilityRole="button"
                testID={`password-toggle-${String(name)}`}
              >
                <Ionicons
                  name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={error ? '#EF4444' : '#A3A3A3'}
                />
              </Pressable>
            )}

            {maxLength && (
              <Text style={styles.characterCount}>
                {String(value || '').length}/{maxLength}
              </Text>
            )}
          </Animated.View>

          {error && (
            <View style={styles.errorMessageContainer}>
              <Ionicons name="alert-circle-outline" size={16} color="#EF4444" />
              <Text style={styles.errorText}>
                {error.message || errorMessage || 'Invalid input'}
              </Text>
            </View>
          )}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    color: '#E5E7EB',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  requiredLabel: {
    color: '#F3F4F6',
  },
  asterisk: {
    color: '#EF4444',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 4,
    minHeight: 56,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  multilineContainer: {
    alignItems: 'flex-start',
    minHeight: 100,
  },
  errorContainer: {
    borderColor: '#EF4444',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
  },
  disabledContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    opacity: 0.6,
  },
  iconContainer: {
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingVertical: 16,
    fontWeight: '400',
    lineHeight: 20,
  },
  multilineInput: {
    paddingTop: 16,
    paddingBottom: 16,
    textAlignVertical: 'top',
  },
  disabledInput: {
    color: '#9CA3AF',
  },
  passwordToggle: {
    padding: 8,
    marginLeft: 8,
  },
  characterCount: {
    color: '#6B7280',
    fontSize: 12,
    marginLeft: 8,
    fontWeight: '500',
  },
  errorMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 4,
  },
  errorText: {
    marginLeft: 6,
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
});

// Usage examples:
/*
// Basic usage
<AuthInput
  control={control}
  name="username"
  placeholder="Enter your username"
  label="Username"
  inputType="user"
  required
/>

// Email input
<AuthInput
  control={control}
  name="email"
  placeholder="Enter your email"
  label="Email Address"
  inputType="email"
  required
  rules={{
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Invalid email address'
    }
  }}
/>

// Password input
<AuthInput
  control={control}
  name="password"
  placeholder="Enter your password"
  label="Password"
  inputType="password"
  secureTextEntry
  required
  rules={{
    minLength: {
      value: 8,
      message: 'Password must be at least 8 characters'
    }
  }}
/>

// Phone input with max length
<AuthInput
  control={control}
  name="phone"
  placeholder="Enter your phone number"
  label="Phone Number"
  inputType="phone"
  maxLength={15}
  required
/>

// Multiline text area
<AuthInput
  control={control}
  name="bio"
  placeholder="Tell us about yourself..."
  label="Bio"
  multiline
  maxLength={500}
/>
*/
