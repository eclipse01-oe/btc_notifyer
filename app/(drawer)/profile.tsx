import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    Button,
    View,
} from 'react-native';
import { useNavigation } from 'expo-router';

export default function Profile() {
  const navigations = useNavigation()
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button onPress={() => navigations.goBack()} title="Go back home" />
    </View>
  );
}