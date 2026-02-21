import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: Colors.White
  },
  mainContainer: {
    flexGrow: 1,
  },
  backgroundWrapper: {
    flex: 1,
  },
  headContainer: {
    flex: 0.25,
    justifyContent: "center",
    alignItems: "center",
  },
  centerContainer: {
    flex: 0.5,
    // justifyContent: "center",
    // alignItems: "center",
  },
  bottomContainer: {
    flex: 0.22,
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

   tabContainer: {
    width: widthScreen / 1.12,
    alignSelf: 'center',
    height: hp(8),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tabButtonSelect: {
    width: (widthScreen / 1.12) / 2.2,
    alignSelf: 'center',
    backgroundColor: Colors.White,
    borderRadius: 12,
    height: 40,
    justifyContent: 'center',
    alignItems: "center",
    borderBottomWidth: 4,
    borderColor: Colors.Purple,
  },
  tabButton: {
    width: (widthScreen / 1.12) / 2.2,
    alignSelf: 'center',
    backgroundColor: Colors.White,
    borderRadius: 12,
    height: 40,
    justifyContent: 'center',
    alignItems: "center",
    borderBottomWidth: 2,
    borderColor: Colors.IceBlue,
  },
  tabTitleSelect: {
    fontSize: 16,
    fontFamily: 'Roboto-Medium',
    color: Colors.Purple,
  },
  tabTitle: {
    fontSize: 16,
    fontFamily: 'Roboto-Regular',
    color: Colors.RegentGrey,
  },

  loginEmailWrap: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
    justifyContent: "center",
    alignItems: "center",
  },

  wrapper: {
    flexDirection: 'row',
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.White,
    height: hp(6),
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.PastelBlue,
    borderRadius: 12,
    marginTop: hp(2)
  },
  textInput: {
    flex: 1,
    fontFamily: 'Manrope-Regular',
    fontSize: 16,
    color: Colors.Nero,
    marginLeft: hp(2)
  },

  phoneContainer: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    borderRadius: 12,
    height: hp(6),
    borderWidth: 1,
    borderColor: Colors.PastelBlue,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.White,
  },
  phoneWrapper: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
  },
  phoneTextInput: {
    // flex: 1,
    fontFamily: 'Manrope-Regular',
    fontSize: 16,
    color: Colors.Nero,
    marginLeft: hp(1),
  },
  inputFlag: {
    marginLeft: hp(2),
    width: hp(3),
    height: hp(3),
    borderRadius: 50
  },

   bottomWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginBottom: hp(2),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  backButton: {
    width: 54,
    height: 54,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.IceBlue,
  },


  loginButton: {
    width: 120,
    height: 54,
    backgroundColor: Colors.Purple,
    borderRadius: 32,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonTitle: {
    fontSize: hp(1.9),
    color: Colors.White,
    fontFamily: "Manrope-Bold",
  },




});
export default styles;