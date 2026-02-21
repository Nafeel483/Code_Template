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
  cardMainContainer: {
    flex: 1,
    backgroundColor: Colors.White,
    width: widthScreen,
    alignSelf: "center",
    marginTop: hp(2),
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  scrollContent: {
    marginBottom: hp("12%"),
    marginTop: hp(0.5),
  },
  contentContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2),
  },
  contentLeftWrap: {
    flexDirection: 'row',
    alignItems: "center",
  },
  profilePic: {
    width: hp(9),
    height: hp(9),
    borderRadius: 100,
    borderWidth: 4,
    borderColor: Colors.LightPurple
  },
  contentSeperate: {
    marginLeft: hp(1.8)
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3
  },
  userNameText: {
    fontSize: 17,
    fontFamily: "Manrope-Bold",
    color: Colors.Nero,
  },
  ageText: {
    fontSize: 17,
    fontFamily: "Manrope-Medium",
    color: Colors.Nero,
  },
  relationText: {
    fontSize: 13,
    fontFamily: "Manrope-Medium",
    color: Colors.BlueGray,
    marginTop: hp(0.3)
  },
  editWrapper: {
    width: 62,
    height: 25,
    alignSelf: "center",
    borderRadius: 12.5,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.LightPurple,
  },
  editIcon: {
    width: 9.85,
    height: 9.69,
    marginRight: hp(0.7)
  },
  editText: {
    fontSize: hp(1.2),
    fontFamily: "Manrope-Medium",
    color: Colors.Purple,
  },
  cardMainStyle: {
    marginTop: hp(2),
    height: 67,
    width: widthScreen / 1.15,
    alignSelf: "center"
  },
  imageInnerWrap: {
    flex: 1,
    justifyContent: 'center',
    width: "88%",
    alignSelf: "center"
  },
  premiumTitle: {
    fontSize: 20,
    fontFamily: "Manrope-Bold",
    color: Colors.Purple,
  },
  unlockText: {
    marginTop: hp(0.3),
    fontSize: 12,
    fontFamily: "Manrope-Medium",
    color: Colors.Nero,
  },
});
export default styles;