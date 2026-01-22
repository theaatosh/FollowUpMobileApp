import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context"
import Icon from 'react-native-vector-icons/Ionicons';
import authService from '../../services/authService';
import { useAuthStore } from '../../store/useAuthStore';

export default function SignupScreen({ navigation }: any) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuthStore();

  const handleSignup = async () => {
    // Validation
    if (!fullName.trim()) {
      Alert.alert('Error', 'Please enter your full name');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    if (!password.trim()) {
      Alert.alert('Error', 'Please enter a password');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (!agreeToTerms) {
      Alert.alert('Error', 'Please agree to the Terms of Service');
      return;
    }

    setIsLoading(true);
    try {
      const response = await authService.register({
        name: fullName.trim(),
        email: email.trim(),
        password,
      });

      // Update Zustand store
      login(response.user, response.accessToken);

      // Navigation will be handled by your auth flow
    } catch (error: any) {
      Alert.alert('Registration Failed', error.message || 'Could not create account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="flex-1 px-6 pt-12 pb-8">
            {/* Header */}
            <View className="mb-8">
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="mb-6"
              >
                <Icon name="arrow-back" size={24} color="#2E241F" />
              </TouchableOpacity>

              <Text className="text-4xl font-bold text-foreground mb-3">
                Create Account
              </Text>
              <Text className="text-base text-foreground/60">
                Sign up to get started
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-4">
              {/* Full Name Input */}
              <View>
                <Text className="text-sm font-medium text-foreground mb-2">
                  Full Name
                </Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <Icon name="person-outline" size={20} color="#2E241F" style={{ opacity: 0.5 }} />
                  </View>
                  <TextInput
                    className="bg-card border border-foreground/10 rounded-2xl px-12 py-4 text-foreground text-base"
                    placeholder="Enter your full name"
                    placeholderTextColor="#2E241F80"
                    value={fullName}
                    onChangeText={setFullName}
                  />
                </View>
              </View>

              {/* Email Input */}
              <View>
                <Text className="text-sm font-medium text-foreground mb-2">
                  Email
                </Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <Icon name="mail-outline" size={20} color="#2E241F" style={{ opacity: 0.5 }} />
                  </View>
                  <TextInput
                    className="bg-card border border-foreground/10 rounded-2xl px-12 py-4 text-foreground text-base"
                    placeholder="Enter your email"
                    placeholderTextColor="#2E241F80"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View>
                <Text className="text-sm font-medium text-foreground mb-2">
                  Password
                </Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <Icon name="lock-closed-outline" size={20} color="#2E241F" style={{ opacity: 0.5 }} />
                  </View>
                  <TextInput
                    className="bg-card border border-foreground/10 rounded-2xl px-12 py-4 text-foreground text-base"
                    placeholder="Create a password"
                    placeholderTextColor="#2E241F80"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                  />
                  <TouchableOpacity
                    className="absolute right-4 top-4 z-10"
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Icon
                      name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color="#2E241F"
                      style={{ opacity: 0.5 }}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Confirm Password Input */}
              <View>
                <Text className="text-sm font-medium text-foreground mb-2">
                  Confirm Password
                </Text>
                <View className="relative">
                  <View className="absolute left-4 top-4 z-10">
                    <Icon name="lock-closed-outline" size={20} color="#2E241F" style={{ opacity: 0.5 }} />
                  </View>
                  <TextInput
                    className="bg-card border border-foreground/10 rounded-2xl px-12 py-4 text-foreground text-base"
                    placeholder="Confirm your password"
                    placeholderTextColor="#2E241F80"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                  />
                  <TouchableOpacity
                    className="absolute right-4 top-4 z-10"
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Icon
                      name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color="#2E241F"
                      style={{ opacity: 0.5 }}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Terms and Conditions */}
              <TouchableOpacity
                className="flex-row items-start mt-4"
                onPress={() => setAgreeToTerms(!agreeToTerms)}
              >
                <View
                  className={`w-5 h-5 rounded border-2 mr-3 items-center justify-center mt-0.5 ${agreeToTerms
                    ? 'bg-primary border-primary'
                    : 'bg-transparent border-foreground/20'
                    }`}
                >
                  {agreeToTerms && (
                    <Icon name="checkmark" size={14} color="#FFFFFF" />
                  )}
                </View>
                <Text className="text-sm text-foreground/70 flex-1">
                  I agree to the{' '}
                  <Text className="text-primary font-medium">Terms of Service</Text>
                  {' '}and{' '}
                  <Text className="text-primary font-medium">Privacy Policy</Text>
                </Text>
              </TouchableOpacity>

              {/* Sign Up Button */}
              <TouchableOpacity
                className={`rounded-2xl py-4 mt-6 shadow-lg ${agreeToTerms && !isLoading
                  ? 'bg-primary shadow-primary/30'
                  : 'bg-foreground/20'
                  }`}
                onPress={handleSignup}
                activeOpacity={0.8}
                disabled={!agreeToTerms || isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text className="text-white text-center text-base font-semibold">
                    Sign Up
                  </Text>
                )}
              </TouchableOpacity>

              {/* Divider */}
              <View className="flex-row items-center my-6">
                <View className="flex-1 h-px bg-foreground/10" />
                <Text className="mx-4 text-foreground/50 text-sm">or sign up with</Text>
                <View className="flex-1 h-px bg-foreground/10" />
              </View>

              {/* Social Signup Buttons */}
              <View className="flex-row gap-4">
                <TouchableOpacity className="flex-1 bg-card border border-foreground/10 rounded-2xl py-4 flex-row items-center justify-center">
                  <Icon name="logo-google" size={20} color="#E76E50" />
                  <Text className="ml-2 text-foreground font-medium">Google</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 bg-card border border-foreground/10 rounded-2xl py-4 flex-row items-center justify-center">
                  <Icon name="logo-apple" size={20} color="#2E241F" />
                  <Text className="ml-2 text-foreground font-medium">Apple</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Link */}
            <View className="flex-row justify-center mt-auto pt-6">
              <Text className="text-foreground/60">Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text className="text-primary font-semibold">Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}