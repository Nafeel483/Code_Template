import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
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
  },
  descriptionText: {
    fontSize: 14,
    color: Colors.RegentGrey,
    fontFamily: "Manrope-Medium",
  },


  optionsHeadContainer: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
    marginTop: hp(2),
  },

  optionHeadText: {
    fontSize: 16,
    color: Colors.BlueGray,
    fontFamily: "Manrope-SemiBold",
  },
  optionsContainer: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
    marginTop: hp(0.8),
    alignItems: 'flex-end'
  },
  optionWrapContainer: {
    width: widthScreen / 1.15,
    borderRadius: 12,
    backgroundColor: Colors.IceBlue,
  },
  optionsWrap: {
    width: '97%',
    alignSelf: 'center',
    marginTop: hp(0.7),
    marginBottom: hp(0.7),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  optionButton: {
    width: '33.3%',
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: "transparent"
  },
  optionButtonBold: {
    width: '33.3%',
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: Colors.White,
  },
  optionText: {
    fontSize: 16,
    color: Colors.RegentGrey,
    fontFamily: "Manrope-SemiBold",
  },
  optionTextBold: {
    fontSize: 16,
    color: Colors.Nero,
    fontFamily: "Manrope-SemiBold",
  },
  line: {
    height: 1,
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.PastelBlue,
    marginTop: hp(1.5),
  },

  kidsInputButton: {
    width: '48%',
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: "transparent"
  },
  kidsInputButtonBold: {
    width: '48%',
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: Colors.White,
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