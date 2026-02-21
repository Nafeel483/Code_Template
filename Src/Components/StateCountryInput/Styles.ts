import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2),
  },
  contentContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: 'row',
    alignItems: "center",
    marginTop: hp(2.5),
  },
  contentTitle: {
    fontSize: 16,
    color: Colors.Nero,
    fontFamily: "Manrope-SemiBold",
  },
  noteTitle: {
    fontSize: 12,
    color: Colors.BlueGray,
    fontFamily: "Manrope-Medium",
  },
  searchContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    height: 60,
    marginTop: hp(1),
    marginBottom: hp(1),
    backgroundColor: Colors.White,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.PastelBlue,
  },
  headerContainer: {
    width: '100%',
    alignSelf: "center",
    height: 56,
    backgroundColor: Colors.White,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    // alignContent: 'center',
  },
  locationContainer: {
    // flex: 1,
    flex: 0,
    zIndex: 1,
    height: 220,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 12,
  },
  textInputMain: {
    backgroundColor: 'transparent',
    // height: 40,
    width: '70%',
  },
  textInput: {
    flex: 1,
    marginLeft: hp(1.5),
    fontSize: 16,
    fontFamily: "Manrope-SemiBold",
    color: Colors.Nero,
  },
  locationListview: {
    width: '100%',
    alignSelf: 'center',
    borderRadius: 12,
    marginTop: hp(1),
    color: Colors.Nero,
    marginBottom: hp(1)
  },
  listRow: {
    backgroundColor: Colors.IceBlue,
    height: 50,
    color: Colors.RegentGrey
  },
  descriptionDetail: {
    fontSize: 14,
    fontFamily: "Manrope-Regular",
    color: Colors.RegentGrey
  },
  icon: {
    marginLeft: hp(1),
    width: 22,
    height: 22
  },
  locIcon: {
    marginRight: hp(1),
    color: Colors.LavenderGray,
  },
  seperateLine: {
    height: 1,
    backgroundColor: Colors.PastelBlue,
  },
  poweredListview: {
    // backgroundColor: Colors.White,
    // borderRadius: 8,
  },
});
export default styles;