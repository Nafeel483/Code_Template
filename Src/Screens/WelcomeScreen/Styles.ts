import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;
 
const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: Colors.White,
  },
  mainContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headContainer: {
    flex: 0.25,
    justifyContent: "center",
    alignItems: "center",
  },
  centerContainer: {
    flex: 0.3,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomContainer: {
    flex: 0.45,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  logoWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  logoIcon: {
    width: 47.12,
    height: 36.2,
    resizeMode: "contain",
    alignSelf: "center"
  },
  appNameWrap: {
    marginTop: hp(1.5),
    justifyContent: "center",
    alignItems: "center",
  },
  nameText: {
    fontSize: 20,
    color: Colors.Purple,
    fontFamily: "Urbanist-Medium",
  },
  screenTitleWrap: {
    width: widthScreen / 1.4,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  titleText: {
    fontSize: 48,
    color: Colors.Purple,
    fontFamily: "Urbanist-Medium",
    textAlign: "center",
    width: "90%",
    lineHeight: 45
  },
  continueButton: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.Purple,
    height: hp(6),
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  continueText: {
    fontSize: 15,
    color: Colors.White,
    fontFamily: "Manrope-SemiBold",
  },
  socialButton: {
    marginTop: hp(1.8),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.IceBlue,
    height: hp(6),
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  socialText: {
    fontSize: 15,
    color: Colors.DarkPurple,
    fontFamily: "Manrope-SemiBold",
    marginLeft: hp(0.5)
  },
  socialIcon: {
    marginRight: hp(0.5),
    width: hp(2.6),
    height: hp(2.6),
    resizeMode: "contain",
  },

  loginWrap: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    fontSize: 14,
    color: Colors.Nero,
    fontFamily: "Manrope-Bold",
  },
  bottomWrap: {
    marginBottom: hp(1),
    marginTop: hp(2.5),
    width: widthScreen / 1.8,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomText: {
    fontSize: 12,
    color: Colors.Nero,
    fontFamily: "Manrope-Regular",
    textAlign: "center"
  },
  bottomBoldText: {
    fontSize: 12,
    color: Colors.Nero,
    fontFamily: "Manrope-ExtraBold",
    textAlign: "center"
  },

});
export default styles;