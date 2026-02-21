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
    flex: 1,
  },
  cardMainContainer: {
    flex: 1,
    backgroundColor: Colors.White,
    width: widthScreen,
    alignSelf: "center",
    marginTop: hp(2),
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  mainDataContainer: {
    flex: 1,
  },
  scrollContent: {
    marginBottom: hp("8%"),
  },
  contentContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2.5),
    marginBottom: hp(2)
  },

  microfoneWrap: {
    width: 37,
    height: 37,
    borderRadius: 100,
    backgroundColor: Colors.Purple,
    justifyContent: "center",
    alignItems: "center",
    marginRight: hp(0.8)
  },


  bottomContainer: {
    width: widthScreen,
    alignSelf: "center",
    backgroundColor: Colors.White,
    height: hp(10),
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "rgba(0, 0, 0, 0.3)",
    shadowOffset: { width: 0, height: -5 }, // Negative height for top shadow
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },

  messageWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    height: 50,
    borderRadius: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.White,
    borderWidth: 1,
    borderColor: Colors.Pale,
    marginTop: hp(1)
  },
  messageInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.Nero,
    fontFamily: "Manrope-Medium",
    marginLeft: hp(1.4),
  },
  iconStyle: {
    width: 20,
    height: 20,
    marginLeft: hp(1.5)
  },

});
export default styles;