import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
const {width} = Dimensions.get('window')
const profileInfo = [
  {id: 1, info: 'Username:'},
  {id: 2, info: 'Post:'},
  {id: 3, info: 'Activities:'},
  {id: 4, info: 'Merits:'},
  {id: 5, info: 'Trust:'},
  {id: 6, info: 'Email:'}

]
interface ProfileProps {
  imgConStyle?: object;
  imgStyle?: object;
  textConStyle?: object;
  textStyle?: object;
  styleText?: object;
}

export default function Profile(p: ProfileProps) {

  return (
    <ScrollView contentContainerStyle={[{ flexGrow: 1,}]}>
      <View style={profileStyle.profileCon}>

        <View style={[{backgroundColor:'#d8d98f3f'}, profileStyle.imageCon, p.imgConStyle,
          {paddingVertical: Platform.OS === 'web' ? 0 : 20}
        ]}>
          <Image
            source={require('@/assets/images/profile.png')} 
            style={[profileStyle.image, p.imgStyle]}
          />
        </View>

        <View style={[profileStyle.infoCon, p.textConStyle]}>
          {profileInfo.map((info)=>{
            return(
              <View key={info.id} style={[profileStyle.infoText, p.textStyle]}>
                <Text style={[{fontFamily: 'Poppins_400Regular', fontWeight: '900'}, p.styleText]}>
                  {info.info}
                </Text>
              </View>
            )
          })}
        </View>
      </View>
    </ScrollView>
  );
}

const profileStyle = StyleSheet.create({
  profileCon:{
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: 10,
    marginHorizontal: width * 0.1
  },
  imageCon:{
    margin: 50,
    marginTop: 0,
    marginBottom: 0,
    justifyContent: 'center',
  },
  image: {
    width: 250,
    height: 250,
  },
  infoCon: {
    margin: 50,
    marginTop: 0,
  },
  infoText: {
    padding: 15,
  }
})
