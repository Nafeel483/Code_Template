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
  contentContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2.5),
    marginBottom: hp(2)
  },
  leftWrapper: {
    width: 150,
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: "center",
  },
  tabActiveWrap: {
    width: 72,
    height: 34,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.Nero,
    borderWidth: 1,
    borderColor: Colors.Nero,
  },
  tabInActiveWrap: {
    width: 72,
    height: 34,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.White,
    borderWidth: 1,
    borderColor: Colors.PastelBlue,
  },
  activeText: {
    fontSize: hp(1.3),
    color: Colors.White,
    fontFamily: "Manrope-SemiBold",
  },
  inActiveText: {
    fontSize: hp(1.3),
    color: Colors.BlueGray,
    fontFamily: "Manrope-SemiBold",
  },

  filterWrap: {
    width: 81,
    height: 34,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.IceBlue,
    borderWidth: 1,
    borderColor: Colors.IceBlue
  },
  filterText: {
    marginLeft: hp(0.5),
    fontSize: hp(1.3),
    color: Colors.BlueGray,
    fontFamily: "Manrope-Bold",
  },
  listMainContent: {
    marginBottom: hp("12%")
  },

});
export default styles;