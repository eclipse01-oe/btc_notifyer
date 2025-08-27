import React, { useState } from 'react';
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View
} from 'react-native';


type ToggleMap = { 1: boolean; 2: boolean; 3: boolean; 4: boolean };

type SettingsProps = {
  navigation?: any; // adjust to your navigation type if needed
};

export default function Settings(_props: SettingsProps) {

  const [toggle, setToggle] = useState<ToggleMap>({
    1: false,
    2: false,
    3: false,
    4: false,
  });

  const settingOptions: { id: 1 | 2 | 3 | 4; text: string }[] = [
    { id: 1, text: 'Turn off Notifications' },
    { id: 2, text: 'Turn off Profile' },
    { id: 3, text: 'Delete Account' },
    { id: 4, text: 'Log out' },
  ];

  return (
    <ScrollView>
      <View
        style={{
          paddingHorizontal: 20,
          paddingRight: Platform.OS === 'web' ? Dimensions.get('window').width * 0.3 : 20,
        }}
      >
        {settingOptions.map((option) => {
          return (
            <View
              key={option.id}
              style={[settingsStyle.optionsCon, { justifyContent: 'space-between' }]}
            >
              <Text
                style={{
                  flex: 1,
                  fontFamily: 'Poppins_400Regular',
                  fontWeight: '900',
                  marginTop: 17,
                }}
              >
                {option.text}
              </Text>

              <Switch
                value={toggle[option.id]}
                onValueChange={(value) => setToggle({ ...toggle, [option.id]: value })}
              />
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const settingsStyle = StyleSheet.create({
  optionsCon: {
    display: 'flex',
    flex: 1,
    flexGrow: 1,
    flexDirection: 'row',
    padding: 20,
  },
});