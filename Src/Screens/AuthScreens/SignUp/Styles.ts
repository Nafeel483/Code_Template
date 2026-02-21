import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: Colors.LightPurple
  },
  mainContainer: {
    flexGrow: 1,
  },
  backgroundWrapper: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.5)',
    width: widthScreen / 1.2,
    alignSelf: "center",
    marginTop: hp(3),
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.White,
    width: widthScreen,
    alignSelf: "center",
    marginTop: hp(2),
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  contentContainer: {
    flex: 0.75,
    marginTop: hp(1),
  },
  bottomContainer: {
    flex: 0.25,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  segmentContainer: {
    marginBottom: hp(1.5)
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


  dataContainer: {
    marginTop: hp(2.5),
    width: widthScreen / 1.15,
    alignSelf: 'center',
  },
  headerText: {
    fontSize: 22,
    color: Colors.DarkNero,
    fontFamily: "Manrope-Bold",
  },
  descriptionWrap: {
    marginTop: hp(1),
    width: "85%",
  },
  descriptionText: {
    fontSize: 14,
    color: Colors.RegentGrey,
    fontFamily: "Manrope-Medium",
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
    fontSize: 15,
    color: Colors.Nero,
    marginLeft: hp(1)
  },
  inputIcon: {
    marginLeft: hp(2),
    color: Colors.WildBlue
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
    color: Colors.Black,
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
    marginBottom: hp("4%"),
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

  nextButton: {
    width: 120,
    height: 54,
    backgroundColor: Colors.Purple,
    borderRadius: 32,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: hp(1.8),
    color: Colors.White,
    fontFamily: "Helvetica-Bold",
  },

  nextIcon: {
    color: Colors.White,
    marginLeft: hp(1)
  }


});
export default styles;