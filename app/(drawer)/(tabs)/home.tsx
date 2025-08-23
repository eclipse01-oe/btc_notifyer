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
} from 'react-native';
import onboardingStyle from '@/app/_styles/onboarding_styles'

const Home = ()=>{
    const data=[{id:1, item: 'item1'}, {id:2, item: 'item1'},{id:3, item: 'item1'},
    {id:4, item: 'item1'},{id:5, item: 'item1'},{id:7, item: 'item1'},
    {id:8, item: 'item1'},{id:9, item: 'item1'}, {id:10, item: 'item1'},
    {id:11, item: 'item1'}, {id:12, item: 'item1'}, {id:13, item: 'item1'},
    {id:14, item: 'item1'},{id:15, item: 'item1'},{id:16, item: 'item1'},
    {id:17, item: 'item1'}, {id:18, item: 'item1'}, {id:19, item: 'item1'},
    {id:20, item: 'item1'}, {id:21, item: 'item1'},{id:22, item: 'item2'}, 
    {id:23, item: 'item3'}, {id:24, item: 'item4'}, {id:25, item: 'item5'},]

  return (
    <ScrollView
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={Platform.OS === 'web' ? true : false}
      nestedScrollEnabled={true} // 👈 Important for Android
    >
      <View>
        <Text>NOTIFICATION TAB</Text>
        <Text>stay updated with all forum activities</Text>
      </View>

      <View>
        <TextInput
          style={[onboardingStyle.input, { width: 300, marginTop: 20 }]}
          placeholder="Enter your bitcointalk username"
          autoCapitalize="words"
        />
        <TouchableOpacity style={[onboardingStyle.button, { width: 50, padding: 5 }]}>
          <Text style={{ fontSize: 12 }}>button</Text>
        </TouchableOpacity>
      </View>

      <View>
        <View style={[HomeStyle.containerstyle, { height: 'auto' }]}>
          <Text>Profile 🙍</Text>
        </View>
        <View style={HomeStyle.containerstyle}>
          <Text>Enter your BitcoinTalk Username to see your profile</Text>
        </View>
      </View>

      {/* 🔔 Notification Box with Fixed Height and Scrollable Content */}
      <View >
        <View style={[HomeStyle.containerstyle, {height: 'auto'}]}>
            <Text>NOTIFICATIONS 🔔</Text>
        </View>
        
        {Platform.OS === 'web'?
            <FlatList contentContainerStyle={
                [HomeStyle.containerstyle,
                {flexDirection: 'row', alignItems: 'flex-start'},
                HomeStyle.scrollCon
                ]}
              data={data}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <Text>{item.item}</Text>
              )}
              scrollEnabled={true}
              nestedScrollEnabled={true}
              showsVerticalScrollIndicator={true}
            />:
            <View
                style={[HomeStyle.containerstyle,
                { flexDirection: 'column', alignItems: 'flex-start' },
                HomeStyle.scrollCon
                ]}>
                {data.map(d => <Text key={d.id}>{d.item}</Text>)}
            </View>
        }
      </View>
    </ScrollView>
  );
};
       
export default Home

const HomeStyle = StyleSheet.create({
    containerstyle:{
        height: 300, width: 400, borderColor: 'gray',borderWidth: 1,
        display: 'flex', flexDirection: 'row', justifyContent: 'space-around',
        alignItems: 'center'
    },
    scrollCon:{
        overflowX: 'hidden',
        overflowY: 'scroll'
    }
})
//  {Platform.OS === 'web'?
//                 <View
//                     style={[HomeStyle.containerstyle,
//                     { flexDirection: 'column', alignItems: 'flex-start' },
//                     HomeStyle.scrollCon
//                     ]}>
//                     {data.map(d => <Text key={d.id}>{d.item}</Text>)}
//                 </View> : 