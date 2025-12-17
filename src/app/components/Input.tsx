import React, { forwardRef } from 'react';
import {
  TextInput,
  TextInputProps,
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../theme';
import { Text } from './Text';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

/**
 * Input Component
 * Reusable text input with theme support, label, and error handling
 */
export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      containerStyle,
      inputStyle,
      style,
      ...props
    },
    ref
  ) => {
    const { colors, spacing, borderRadius, typography } = useTheme();

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <Text
            style={[
              typography.label,
              {
                color: colors.text,
                marginBottom: spacing.xs,
              },
            ]}
          >
            {label}
          </Text>
        )}
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: colors.inputBackground,
              borderColor: error ? colors.error : colors.inputBorder,
              borderRadius: borderRadius.md,
              borderWidth: 1,
              paddingHorizontal: spacing.md,
            },
          ]}
        >
          {leftIcon && (
            <View style={[styles.iconContainer, { marginRight: spacing.sm }]}>
              {leftIcon}
            </View>
          )}
          <TextInput
            ref={ref}
            style={[
              styles.input,
              typography.body,
              {
                color: colors.text,
                flex: 1,
                paddingVertical: spacing.md,
              },
              inputStyle,
              style,
            ]}
            placeholderTextColor={colors.inputPlaceholder}
            {...props}
          />
          {rightIcon && (
            <View style={[styles.iconContainer, { marginLeft: spacing.sm }]}>
              {rightIcon}
            </View>
          )}
        </View>
        {error && (
          <Text
            style={[
              typography.caption,
              {
                color: colors.error,
                marginTop: spacing.xs,
              },
            ]}
          >
            {error}
          </Text>
        )}
      </View>
    );
  }
);

Input.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    padding: 0,
    margin: 0,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

