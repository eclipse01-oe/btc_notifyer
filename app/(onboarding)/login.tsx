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
import { Link, useRouter } from 'expo-router'
import { useSignIn } from '@clerk/clerk-expo'

const Login = ()=>{

    const { signIn, setActive, isLoaded } = useSignIn()
    const router = useRouter()    
    const [emailAddress, setEmailAddress] = React.useState('')
    const [password, setPassword] = React.useState('')

  // Handle the submission of the sign-in form
  const onSignInPress = async () => {
    if (!isLoaded) return

    // Start the sign-in process using the email and password provided
    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      })

      // If sign-in process is complete, set the created session as active
      // and redirect the user
      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId })
        router.replace('/(drawer)/(tabs)/home')
      } else {
        // If the status isn't complete, check why. User might need to
        // complete further steps.
        console.error(JSON.stringify(signInAttempt, null, 2))
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }
  }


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
                        value={emailAddress}
                        onChange={(e)=>setEmailAddress(e.nativeEvent.text)}
                        style={onboardingStyle.input}/>
                    </View>

                    <View style={onboardingStyle.inputContainer}>
                        <Text style={onboardingStyle.label}>Pasword</Text>
                        <TextInput placeholder='pasword'
                        value={password}
                        onChange={(e)=>setPassword(e.nativeEvent.text)}
                        style={onboardingStyle.input}/>
                    </View>

                    <View style={onboardingStyle.inputContainer}>
                        <Text style={onboardingStyle.label}>Confirm Password</Text>
                        <TextInput placeholder='Confirm Password'
                        style={onboardingStyle.input}/>
                    </View>

                    <View style={onboardingStyle.scrollContainer}>
                        <TouchableOpacity style={onboardingStyle.button}
                        onPress={onSignInPress}
                        >
                            <Text>Log In</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

export default Login