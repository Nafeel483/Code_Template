import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  mainContainer: {
    width: widthScreen / 1.12,
    alignSelf: "center",
    marginTop: hp(2),
  },
  mainWrapper: {
    width: widthScreen / 1.12,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  leftWraper: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarWrap: {
    width: 60,
  },
  avatarImage: {
    width: 56,
    height: 56,
    borderRadius: 100,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 100, // Makes it a circle
    backgroundColor: Colors.IceBlue,
    borderWidth: 1,
    borderColor: Colors.IceBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.Nero, // Text color
    fontSize: 15,
    fontFamily: "Urbanist-Bold",
  },
  seperateWrapper: {
    marginLeft: hp(1.5)
  },

  userNameText: {
    fontSize: 16,
    fontFamily: "Manrope-Bold",
    color: Colors.Nero,
  },

  onlineStyle: {
    width: 6,
    height: 6,
    borderRadius: 100,
    backgroundColor: Colors.Green,
    marginLeft: hp(1)
  },
  timeText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 12,
    color: Colors.WildBlue
  },
  messageText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    color: Colors.Nero,
    marginTop: hp(0.3)
  },
  unreadWrap: {
    marginTop: hp(0.7),
    width: 20,
    height: 20,
    borderRadius: 100,
    backgroundColor: Colors.Nero,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "flex-end"
  },
  unreadCount: {
    fontFamily: 'Manrope-Medium',
    fontSize: 9,
    color: Colors.White,
  },
});
export default styles;