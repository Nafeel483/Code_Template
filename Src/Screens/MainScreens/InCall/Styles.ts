import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  backgroundWrapper: {
    width: widthScreen,
    height: heightScreen,
    backgroundColor: Colors.LightPurple
  },
  mainContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headContainer: {
    flex: 0.15,
    justifyContent: "center",
    alignItems: "center",
  },
  centerContainer: {
    flex: 0.7,
    justifyContent: "center",
    alignItems: "center",
  },
  bottomContainer: {
    flex: 0.15,
    justifyContent: "center",
    alignItems: "center",
  },

  timeWrapper: {
    width: 62,
    height: 30,
    alignSelf: "center",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.Purple
  },
  timeText: {
    fontSize: 12,
    fontFamily: "Manrope-Medium",
    color: Colors.White,
  },
  description: {
    fontSize: 14,
    fontFamily: "Manrope-Medium",
    color: Colors.Nero,
    textAlign: 'center',
    marginTop: hp(1)
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    // marginTop: hp(0.5)
  },
  userNameText: {
    fontSize: 23,
    fontFamily: "Manrope-Bold",
    color: Colors.Nero,
  },
  ageText: {
    fontSize: 23,
    fontFamily: "Manrope-Medium",
    color: Colors.Nero,
  },


  scrollContent: {
    marginTop: hp(4),
    width: widthScreen / 1.2,
    alignSelf: 'center',
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userMainBlurView: {
    width: hp(26.2),
    height: hp(26.2),
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center"
  },
  userIconContainer: {
    width: hp(23.2),
    height: hp(23.2),
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center"
  },
  userIconWrap: {
    width: hp(20.8),
    height: hp(20.8),
    backgroundColor: Colors.White,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center"
  },
  userIcon: {
    width: hp(19),
    height: hp(19),
    borderRadius: 100
  },

  bottomContent: {
    width: widthScreen / 1.2,
    alignSelf: 'center',
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconStyle: {
    width: 50,
    height: 50,
  },

  endIcon: {
    width: 66,
    height: 66,
    alignSelf: "center"
  }
});
export default styles;