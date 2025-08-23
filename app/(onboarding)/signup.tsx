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
import { SafeAreaView } from 'react-native-safe-area-context';
import onboardingStyle from '../_styles/onboarding_styles';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSignup = () => {
    // Basic validation
    if (!formData.name || !formData.email || !formData.password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    // TODO: Implement actual signup logic
    Alert.alert('Success', 'Account created successfully!');
    console.log('Signup data:', formData);
  };

  return (

      <KeyboardAvoidingView 
        style={onboardingStyle.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          contentContainerStyle={onboardingStyle.scrollContainer}
          showsVerticalScrollIndicator={Platform.OS === 'web' ? true : false}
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
                secureTextEntry={true}
              />
            </View>

            <View style={onboardingStyle.inputContainer}>
              <Text style={onboardingStyle.label}>Confirm Password</Text>
              <TextInput
                style={onboardingStyle.input}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChangeText={(value) => handleInputChange('confirmPassword', value)}
                secureTextEntry={true}
              />
            </View>

            <TouchableOpacity 
              style={onboardingStyle.button}
              onPress={handleSignup}
            >
              <Text style={onboardingStyle.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity style={onboardingStyle.loginLink}>
              <Text style={onboardingStyle.loginLinkText}>
                Already have an account? <Text style={onboardingStyle.loginLinkHighlight}>Log In</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
  );
};

export default Signup;