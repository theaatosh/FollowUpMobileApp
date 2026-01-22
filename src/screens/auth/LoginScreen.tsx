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

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuthStore();

  const handleLogin = async () => {
    // Validation
    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    if (!password.trim()) {
      Alert.alert('Error', 'Please enter your password');
      return;
    }

    setIsLoading(true);
    try {
      console.log("hello from here")
      const response = await authService.login({
        email: email.trim(),
        password: password.trim()
      });
      console.log(response)
      // Update Zustand store
      login(response.user, response.accessToken);

      // Navigation will be handled by your auth flow
    } catch (error: any) {
      Alert.alert('Login Failed', error.message || 'Invalid credentials');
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
            <View className="mb-12">
              <Text className="text-4xl font-bold text-foreground mb-3">
                Welcome Back
              </Text>
              <Text className="text-base text-foreground/60">
                Sign in to continue
              </Text>
            </View>

            {/* Form */}
            <View className="space-y-5">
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
                    placeholder="Enter your password"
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

              {/* Remember Me & Forgot Password */}
              <View className="flex-row justify-between items-center mt-2">
                <TouchableOpacity
                  className="flex-row items-center"
                  onPress={() => setRememberMe(!rememberMe)}
                >
                  <View
                    className={`w-5 h-5 rounded border-2 mr-2 items-center justify-center ${rememberMe
                      ? 'bg-primary border-primary'
                      : 'bg-transparent border-foreground/20'
                      }`}
                  >
                    {rememberMe && (
                      <Icon name="checkmark" size={14} color="#FFFFFF" />
                    )}
                  </View>
                  <Text className="text-sm text-foreground/70">Remember me</Text>
                </TouchableOpacity>

                <TouchableOpacity>
                  <Text className="text-sm text-primary font-medium">
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Login Button */}
              <TouchableOpacity
                className="bg-primary rounded-2xl py-4 mt-8 shadow-lg shadow-primary/30"
                onPress={handleLogin}
                activeOpacity={0.8}
                disabled={isLoading}
                style={{ opacity: isLoading ? 0.7 : 1 }}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text className="text-white text-center text-base font-semibold">
                    Sign In
                  </Text>
                )}
              </TouchableOpacity>

              {/* Divider */}
              <View className="flex-row items-center my-8">
                <View className="flex-1 h-px bg-foreground/10" />
                <Text className="mx-4 text-foreground/50 text-sm">or continue with</Text>
                <View className="flex-1 h-px bg-foreground/10" />
              </View>

              {/* Social Login Buttons */}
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

            {/* Sign Up Link */}
            <View className="flex-row justify-center mt-auto pt-8">
              <Text className="text-foreground/60">Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                <Text className="text-primary font-semibold">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}