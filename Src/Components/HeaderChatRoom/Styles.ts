import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    width: widthScreen,
    alignSelf: "center",
  },
  headerContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: hp(2),
    marginBottom: hp(1)
  },
  headerWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  backWraper: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: "center"
  },
  backIcon: {
    color: Colors.Black
  },
  contentWrap: {
    marginLeft: hp(1.2),
    flexDirection: "row",
    alignItems: "center",
  },
  rightHeadLeft: {
    flexDirection: "row",
    alignItems: "center",
    // marginTop: hp(0.5)
  },
  userInfo: {
    marginLeft: hp(1)
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 100,
  },
  avatar: {
    width: 48,
    height: 48,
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

  relationText: {
    fontSize: 11,
    fontFamily: "Manrope-Medium",
    color: Colors.BlueGray,
    marginTop: hp(0.3)
  },
  userNameText: {
    fontSize: 14,
    fontFamily: "Manrope-Bold",
    color: Colors.Nero,
  },
  ageText: {
    fontSize: 14,
    fontFamily: "Manrope-Medium",
    color: Colors.Nero,
  },
  rightWrapper: {
    flexDirection: 'row',
    alignItems: "center",
  },
  notifyWrap: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    width: 17,
    height: 20
  },
  addWrap: {
    marginLeft: hp(1.5),
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },

  iconStyle: {
    width: 18,
    height: 18,
    resizeMode: 'contain'
  },
  popoverAIContent: {
    width: 162,
    marginTop: hp(1),
    borderRadius: 14,
    borderTopRightRadius: 0,
  },
  popoveContent: {
    width: 162,
    borderRadius: 14,
    borderTopRightRadius: 0,
    borderWidth: 1,
    backgroundColor: Colors.White,
    borderColor: Colors.PastelBlue,
  },
  popoverInner: {
    width: '100%',
    alignSelf: "center",
    backgroundColor: Colors.White,
    marginTop: hp(1.3),
    marginBottom: hp(1.3),
  },
  dataInner: {
    marginTop: hp(0.7),
    marginBottom: hp(0.7),
  },
  popoverSelect: {
    width: '85%',
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",

  },
  popoverAiText: {
    width: "72%",
    fontFamily: "Manrope-Medium",
    fontSize: 14,
    color: Colors.BlueGray,
  },
});
export default styles;