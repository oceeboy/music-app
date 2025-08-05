import React, { JSX, useRef } from 'react';
import {
  Animated,
  GestureResponderEvent,
  Pressable,
  StyleProp,
  Text,
  TextStyle,
  ViewStyle,
} from 'react-native';

type ButtonProps = {
  onPress?: (event: GestureResponderEvent) => void;
  title?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  pressedBg?: string;
  pressedBorderColor?: string;
  pressedBorderWidth?: number;
  borderRadius?: number;
  padding?: number;
  loading?: boolean;
};

export function Button({
  onPress,
  title,
  disabled = false,
  style,
  textStyle,
  pressedBg = '#3399ff',
  pressedBorderColor = '#0057d8',
  pressedBorderWidth = 2,

  borderRadius = 8,
  padding = 10,
  loading = false,
}: ButtonProps): JSX.Element {
  const scale = useRef(new Animated.Value(1)).current;

  const animateIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 10,
    }).start();
  };

  const animateOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 10,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        accessibilityRole="button"
        android_ripple={{ color: '#ddd' }}
        onPressIn={animateIn}
        onPressOut={animateOut}
        style={({ pressed }) => [
          {
            padding,
            borderRadius,
            backgroundColor: disabled ? 'lightgray' : pressed ? pressedBg : 'lightblue',
            borderWidth: disabled ? 0 : pressed ? pressedBorderWidth : 0,
            borderColor: disabled ? 'transparent' : pressed ? pressedBorderColor : 'transparent',
            opacity: disabled ? 0.6 : 1,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
          },
          style,
        ]}
      >
        <Text
          style={[
            {
              color: disabled ? '#777' : '#000',
              fontWeight: '500',
              fontSize: 16,
              textAlign: 'center',
            },
            textStyle,
          ]}
        >
          {loading ? 'Loading...' : title}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
