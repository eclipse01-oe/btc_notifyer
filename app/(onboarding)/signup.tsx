// sign up page
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import onboardingStyle from '../_styles/onboarding_styles';
import { useSignUp } from '@clerk/clerk-expo';
import { Link, useRouter } from 'expo-router';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Return boolean so caller can stop flow on invalid form
  const validateSignupForm = (): boolean => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return false;
    }
    return true;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState('');

  // Handle submission of sign-up form
  const onSignUpPress = async () => {
    if (!isLoaded) return;
    if (!validateSignupForm()) return;

    try {
      await signUp.create({
        emailAddress: formData.email.trim(),
        password: formData.password,
      });

      // Optional: clarify the success message
      Alert.alert('Success', 'Account created. Check your email for the verification code.');

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });

      setPendingVerification(true);
    } catch (err: any) {
      const message = err?.errors?.[0]?.message ?? 'Something went wrong during sign up.';
      Alert.alert('Sign up failed', message);
      console.error(JSON.stringify(err, null, 2));
    }
  };

  // Handle submission of verification form
  const onVerifyPress = async () => {
    if (!isLoaded) return;

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code: code.trim(),
      });

      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace('/(drawer)/(tabs)/home'); // fixed path
      } else {
        console.error(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err: any) {
      const message = err?.errors?.[0]?.message ?? 'Verification failed.';
      Alert.alert('Verification failed', message);
      console.error(JSON.stringify(err, null, 2));
    }
  };

  if (pendingVerification) {
    return (
      <>
        <Text>Verify your email</Text>
        <TextInput
          value={code}
          placeholder="Enter your verification code"
          onChangeText={setCode}
        />
        <TouchableOpacity onPress={onVerifyPress}>
          <Text>Verify</Text>
        </TouchableOpacity>
      </>
    );
  }

  return (
    <KeyboardAvoidingView
      style={onboardingStyle.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={onboardingStyle.scrollContainer}
        showsVerticalScrollIndicator={Platform.OS === 'web'}
      >
        <View style={onboardingStyle.formContainer}>
          <Text style={onboardingStyle.title}>Create Account</Text>
          <Text style={onboardingStyle.subtitle}>Sign up to get started</Text>

          <View style={onboardingStyle.inputContainer}>
            <Text style={onboardingStyle.label}>Full Name</Text>
            <TextInput
              style={onboardingStyle.input}
              placeholder="Enter your full name"
              value={formData.name}
              onChangeText={(value) => handleInputChange('name', value)}
              autoCapitalize="words"
            />
          </View>

          <View style={onboardingStyle.inputContainer}>
            <Text style={onboardingStyle.label}>Email</Text>
            <TextInput
              style={onboardingStyle.input}
              placeholder="Enter your email"
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={onboardingStyle.inputContainer}>
            <Text style={onboardingStyle.label}>Password</Text>
            <TextInput
              style={onboardingStyle.input}
              placeholder="Enter your password"
              value={formData.password}
              onChangeText={(value) => handleInputChange('password', value)}
              secureTextEntry
            />
          </View>

          <View style={onboardingStyle.inputContainer}>
            <Text style={onboardingStyle.label}>Confirm Password</Text>
            <TextInput
              style={onboardingStyle.input}
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChangeText={(value) => handleInputChange('confirmPassword', value)}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={onboardingStyle.button}
            onPress={onSignUpPress}
            disabled={!isLoaded}
          >
            <Text style={onboardingStyle.buttonText}>Sign Up</Text>
          </TouchableOpacity>

          <Link href="/(onboarding)/login" asChild>
            <TouchableOpacity style={onboardingStyle.loginLink}>
              <Text style={onboardingStyle.loginLinkText}>
                Already have an account? <Text style={onboardingStyle.loginLinkHighlight}>Log In</Text>
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Signup;