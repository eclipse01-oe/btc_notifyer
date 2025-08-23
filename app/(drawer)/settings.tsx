import {
    Alert,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Switch
} from 'react-native';
import Checkbox from 'expo-checkbox'
import { useState } from 'react';



export default function Settings({ navigation }) {

  const[toggle, setToggle] = useState({
    1: false,
    2: false,
    3: false,
    4: false})

  const settingOptions = [
    {id: 1, text: 'Turn off Notifications'},
    {id: 2, text: 'Turn off Profile'},
    {id: 3, text: 'Delet Account'},
    {id: 4, text: 'Log out'}
]

  return (
    <ScrollView>
      <View>
        {settingOptions.map((option) => {
          return (
            <View key={option.id}>
                <Text>{option.text}</Text>
                <Switch
                    value={toggle[option.id]}
                    onValueChange={(value) => setToggle({...toggle, [option.id]: value})}
                />
            </View>
          )
      })}
      </View>
    </ScrollView>
  );
}
