import {useState, useEffect} from 'react'
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  View,
  Dimensions
} from 'react-native';
import onboardingStyle from '@/app/_styles/onboarding_styles'
import Profile from '../profile'

const { width } = Dimensions.get('window');

const Home = ()=>{
  const data=[{id:1, item: 'item1'}, {id:2, item: 'item1'},{id:3, item: 'item1'},
  {id:4, item: 'item1'},{id:5, item: 'item1'},{id:7, item: 'item1'},
  {id:8, item: 'item1'},{id:9, item: 'item1'}, {id:10, item: 'item1'},
  {id:11, item: 'item1'}, {id:12, item: 'item1'}, {id:13, item: 'item1'},
  {id:14, item: 'item1'},{id:15, item: 'item1'},{id:16, item: 'item1'},
  {id:17, item: 'item1'}, {id:18, item: 'item1'}, {id:19, item: 'item1'},
  {id:20, item: 'item1'}, {id:21, item: 'item1'},{id:22, item: 'item2'}, 
  {id:23, item: 'item3'}, {id:24, item: 'item4'}, {id:25, item: 'item5'},]

  const [boxWidth, setBoxWidth] = useState(Dimensions.get('window').width * 0.7)
  useEffect(()=>{
    const boxWidthFunc = ()=>{
      setBoxWidth(Dimensions.get('window').width * 0.7)
    }
    Dimensions.addEventListener('change', boxWidthFunc)

  }, [boxWidth])

  return (
    <ScrollView
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={Platform.OS === 'web' ? true : false}
      nestedScrollEnabled={true} // 👈 Important for Android
    >
      <View style={[HomeStyle.searchCon,]}>
        <TextInput
          style={[onboardingStyle.input, { width: width * 0.7 }]}
          placeholder="Enter your bitcointalk username"
          autoCapitalize="words"
        />
        <TouchableOpacity style={[onboardingStyle.button, HomeStyle.button, {padding: 0}]}>
          <Text style={[HomeStyle.font, { fontSize: 15 }]}>send</Text>
        </TouchableOpacity>
      </View>

      <View style={{marginBottom: 20}}>
        <Profile textConStyle={{marginBottom: 5}}/>
      </View>

      {/* 🔔 Notification Box with Fixed Height and Scrollable Content */}
      <View >
        <View style={[HomeStyle.containerstyle, HomeStyle.boxStyle,
          {width: Platform.OS === 'web'? boxWidth : width * 0.9, padding: 20,
            borderRadius: 20, borderBottomLeftRadius: 0, borderBottomRightRadius: 0,
            backgroundColor: '#6ca2dcff'}
          ]}>
            <Text style={HomeStyle.font}>
              NOTIFICATIONS 🔔
            </Text>
        </View>

        <View style={[HomeStyle.containerstyle,
          {width: Platform.OS === 'web'? boxWidth : width * 0.9, marginBottom: 20,
            backgroundColor: '#d8d98f3f'
          }]}>
          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={{padding: 10}}><Text>{item.item}</Text></View>
            )}
            scrollEnabled={true}
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={true}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={5}
          />
        </View>
      </View>
    </ScrollView>
  );
};
       
export default Home

const HomeStyle = StyleSheet.create({
    containerstyle:{
      height: Platform.OS === 'web'? Dimensions.get('window').height * 0.75:
       Dimensions.get('window').height * 0.5,
      borderColor: 'gray',borderWidth: 2,display: 'flex', flexGrow: 1,
      marginHorizontal: Platform.OS === 'web'? width * 0.14 : width * 0.05,
    },
    boxStyle: { height: 'auto', alignItems: 'center', justifyContent: 'center' },
    searchCon: { display: 'flex', flexDirection: 'row', flexGrow: 1,
      marginHorizontal: Platform.OS === 'web'? width * 0.14 : width * 0.03,
      padding: 14
     },
     button: {
      width: 75, marginTop: 6,marginBottom: 0,
      marginHorizontal: 10, justifyContent: 'center',
      height: 40
     },
     font: {fontFamily: 'Poppins_400Regular', fontWeight: '900'}
})