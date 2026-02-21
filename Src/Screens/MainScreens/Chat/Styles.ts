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
    marginBottom: hp("10%")
  },
  listContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2.5),
  },
  contentTitle: {
    fontSize: 17,
    color: Colors.Nero,
    fontFamily: "Manrope-Bold",
  },
  line: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2),
    backgroundColor: Colors.IceBlue,
    height: hp(0.2),
  },
});
export default styles;