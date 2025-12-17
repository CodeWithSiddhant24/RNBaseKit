import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Screen } from '../../../../app/components';
import { Button } from '../../../../app/components';
import { Input } from '../../../../app/components';
import { Text } from '../../../../app/components';
import { Spacer } from '../../../../app/components';
import { Card } from '../../../../app/components';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../../../../app/theme';
import type { LoginRequestDTO } from '../../data/auth.types';

/**
 * Login Screen
 * Modern, polished login UI with improved design
 */
export const LoginScreen: React.FC = () => {
  // All hooks must be called unconditionally at the top
  const [showPassword, setShowPassword] = useState(false);
  const { colors, spacing, borderRadius } = useTheme();
  const { login, isLoading, error } = useAuth();
  
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequestDTO>({
    defaultValues: {
      username: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginRequestDTO) => {
    try {
      await login(data.username, data.password);
    } catch (err) {
      // Error handling is done in the useAuth hook
      console.error('Login error:', err);
    }
  };

  return (
    <Screen
      scrollable
      safeArea
      style={[styles.container, { backgroundColor: colors.background }]}
      scrollViewProps={{
        contentContainerStyle: styles.scrollContent,
        keyboardShouldPersistTaps: 'handled',
      }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header Section */}
          <View style={styles.header}>
            <View
              style={[
                styles.logoContainer,
                {
                  backgroundColor: colors.primary + '15',
                  borderRadius: borderRadius.xl,
                },
              ]}
            >
              <Text
                variant="h1"
                style={StyleSheet.flatten([styles.logoText, { color: colors.primary }])}
              >
                RN
              </Text>
            </View>
            <Spacer size="xl" />
            <Text variant="h1" style={styles.title}>
              Welcome Back
            </Text>
            <Spacer size="sm" />
            <Text variant="body" color="secondary" style={styles.subtitle}>
              Sign in to your account to continue
            </Text>
          </View>

          <Spacer size="xxl" />

          {/* Form Section */}
          <Card variant="elevated" padding style={styles.formCard}>
            {error && (
              <>
                <View
                  style={[
                    styles.errorContainer,
                    {
                      backgroundColor: colors.error + '15',
                      borderColor: colors.error,
                      borderRadius: borderRadius.md,
                    },
                  ]}
                >
                  <Text variant="bodySmall" color="error" style={styles.errorText}>
                    {error}
                  </Text>
                </View>
                <Spacer size="md" />
              </>
            )}

            <Controller
              control={control}
              name="username"
              rules={{
                required: 'Username is required',
                minLength: {
                  value: 3,
                  message: 'Username must be at least 3 characters',
                },
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  label="Username"
                  placeholder="Enter your username"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.username?.message}
                  autoCapitalize="none"
                  autoComplete="username"
                  autoCorrect={false}
                  style={styles.input}
                />
              )}
            />

            <Spacer size="lg" />

            <Controller
              control={control}
              name="password"
              rules={{
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <View>
                  <Input
                    label="Password"
                    placeholder="Enter your password"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.password?.message}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete="password"
                    autoCorrect={false}
                    style={styles.input}
                    rightIcon={
                      <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      >
                        <Text variant="bodySmall" color="primary">
                          {showPassword ? 'Hide' : 'Show'}
                        </Text>
                      </TouchableOpacity>
                    }
                  />
                </View>
              )}
            />

            <Spacer size="md" />

            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.forgotPassword}
            >
              <Text variant="bodySmall" color="primary">
                Forgot Password?
              </Text>
            </TouchableOpacity>

            <Spacer size="xl" />

            <Button
              title="Sign In"
              onPress={handleSubmit(onSubmit)}
              loading={isLoading}
              fullWidth
              size="large"
              variant="primary"
            />
          </Card>

          <Spacer size="lg" />

          {/* Footer Section */}
          <View style={styles.footer}>
            <Text variant="bodySmall" color="secondary" style={styles.footerText}>
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text variant="bodySmall" color="primary" style={styles.signUpLink}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          <Spacer size="xl" />
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 32,
    fontWeight: '700',
  },
  title: {
    textAlign: 'center',
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
  },
  formCard: {
    marginTop: 8,
  },
  errorContainer: {
    padding: 12,
    borderWidth: 1,
  },
  errorText: {
    textAlign: 'center',
  },
  input: {
    marginBottom: 0,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: -8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    textAlign: 'center',
  },
  signUpLink: {
    fontWeight: '600',
  },
});
