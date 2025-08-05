import React, { useState } from 'react';
import { Control, Controller, FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';
import { View } from 'react-native';
import { Input } from './input';

import Ionicons from 'react-native-vector-icons/Ionicons';

interface FormFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  placeholder?: string;
  label?: string;
  rules?: RegisterOptions;
  multiline?: boolean;
  errorMessage?: string;
  required?: boolean;
  secureTextEntry?: boolean;
  textParseInt?: boolean;
  inputProps?: any;
}

export function FormInput<TFieldValues extends FieldValues>({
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
  inputProps = {},
}: FormFieldProps<TFieldValues>) {
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  const finalRules = {
    ...rules,
    ...(required && !rules.required ? { required: 'This field is required' } : {}),
  };

  return (
    <Controller
      control={control}
      name={name}
      rules={
        finalRules as Omit<
          RegisterOptions<TFieldValues, FieldPath<TFieldValues>>,
          'disabled' | 'setValueAs' | 'valueAsNumber' | 'valueAsDate'
        >
      }
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View>
          <Input
            label={label}
            placeholder={placeholder}
            value={value}
            onChangeText={(text: string) => {
              const parsed = textParseInt ? parseInt(text) || 0 : text;
              onChange(parsed);
            }}
            onBlur={onBlur}
            secureTextEntry={secureTextEntry && !isPasswordVisible}
            multiline={multiline}
            error={error?.message || errorMessage}
            suffixIcon={
              secureTextEntry ? (
                <Ionicons
                  name={isPasswordVisible ? 'eye-off' : 'eye'}
                  size={20}
                  color="#888"
                  onPress={() => setPasswordVisible(!isPasswordVisible)}
                  style={{ paddingHorizontal: 8 }}
                />
              ) : undefined
            }
            {...inputProps}
          />
        </View>
      )}
    />
  );
}
