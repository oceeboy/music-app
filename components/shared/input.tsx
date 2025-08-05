import React, { JSX, useEffect, useRef, useState } from 'react';
import {
  Animated,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  labelStyle?: StyleProp<TextStyle>;
  errorStyle?: StyleProp<TextStyle>;
  suffixIcon?: React.ReactNode;
};

export function Input({
  label,
  error,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  value = '',
  secureTextEntry,
  suffixIcon,
  ...props
}: InputProps): JSX.Element {
  const [focused, setFocused] = useState(false);

  const labelAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(labelAnim, {
      toValue: focused || value?.toString().length > 0 ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [focused, value]);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputWrapper}>
        {label && (
          <Animated.Text
            style={[
              styles.label,
              {
                top: labelAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [12, -10],
                }),
                fontSize: labelAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [16, 12],
                }),
                color: focused ? '#007bff' : '#666',
              },
              labelStyle,
            ]}
          >
            {label}
          </Animated.Text>
        )}

        <TextInput
          {...props}
          value={value}
          style={[
            styles.input,
            focused && styles.focusedInput,
            error && styles.errorInput,
            inputStyle,
          ]}
          placeholder={focused || value?.toString().length > 0 ? undefined : label}
          placeholderTextColor="#888"
          secureTextEntry={secureTextEntry}
          onFocus={e => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            props.onBlur?.(e);
          }}
        />
      </View>
      {suffixIcon && <View style={styles.iconWrapper}>{suffixIcon}</View>}
      {error && <Text style={[styles.errorText, errorStyle]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  iconWrapper: {
    position: 'absolute',
    right: 12,
    top: 12,
    zIndex: 2,
  },
  inputWrapper: {
    position: 'relative',
  },
  label: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 4,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  focusedInput: {
    borderColor: '#007bff',
  },
  errorInput: {
    borderColor: '#dc3545',
  },
  errorText: {
    marginTop: 4,
    color: '#dc3545',
    fontSize: 12,
  },
});
