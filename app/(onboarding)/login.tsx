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

const Login = ()=>{
    return(
                <KeyboardAvoidingView style={[{flex:1}, onboardingStyle.container]}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                    <ScrollView 
                    showsVerticalScrollIndicator={Platform.OS === 'web' ? true : false}
                    contentContainerStyle={[{flexGrow:1}, onboardingStyle.scrollContainer]}>      
                        <View style={onboardingStyle.formContainer}>
                            <Text style={onboardingStyle.title}>Login Your Account</Text>
                            <Text style={onboardingStyle.subtitle}>Welcome Back</Text>
                        
                            <View style={onboardingStyle.inputContainer}>
                                <Text style={onboardingStyle.label}>Username</Text>
                                <TextInput placeholder='username'
                                style={onboardingStyle.input}/>
                            </View>

                            <View style={onboardingStyle.inputContainer}>
                                <Text style={onboardingStyle.label}>Pasword</Text>
                                <TextInput placeholder='pasword'
                                style={onboardingStyle.input}/>
                            </View>

                            <View style={onboardingStyle.inputContainer}>
                                <Text style={onboardingStyle.label}>Confirm Password</Text>
                                <TextInput placeholder='Confirm Password'
                                style={onboardingStyle.input}/>
                            </View>

                            <View style={onboardingStyle.scrollContainer}>
                                <TouchableOpacity style={onboardingStyle.button}>
                                    <Text>Log In</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
    );
}

export default Login