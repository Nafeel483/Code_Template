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
  headerContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2),
  },
  closeWrap: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },
  screenTitle: {
    fontSize: 22,
    color: Colors.Nero,
    fontFamily: "Urbanist-Medium",
  },
  empty: {
    width: 40,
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
    marginBottom: hp("6%")
  },
  line: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2),
    backgroundColor: Colors.IceBlue,
    height: hp(0.2),
  },
  contentContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2.5),
  },
  contentTitle: {
    fontSize: 16,
    color: Colors.Nero,
    fontFamily: "Manrope-SemiBold",
  },
  milesText: {
    fontSize: 16,
    color: Colors.Purple,
    fontFamily: "Manrope-SemiBold",
  },
  sliderRow: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(1.2),
    justifyContent: "center",
    alignItems: "center"
  },
  selectedTrack: {
    backgroundColor: Colors.Purple,
  },
  unselectedTrack: {
    backgroundColor: Colors.PastelBlue
  },
  track: {
    height: 9,
    borderRadius: 10,
    width: widthScreen / 1.15,
    alignSelf: "center",
  },
  marker: {
    backgroundColor: Colors.White,
    height: 29,
    width: 29,
    borderRadius: 100,
    borderWidth: 5,
    borderColor: Colors.Purple,
    marginTop: hp(1)
  },
  listContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2.5),
  },
  suggestContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    // height: 70,
    // justifyContent: "center"
    marginTop: hp(1.4)
  },
  listSelectWrap: {
    borderRadius: 8,
    backgroundColor: Colors.Purple,
    borderWidth: 1,
    borderColor: Colors.Purple,
    marginRight: hp(1.2),
    height: 40,
    justifyContent: "center",
    alignItems: "center"
  },
  listTabWrap: {
    borderRadius: 8,
    backgroundColor: Colors.White,
    borderWidth: 1,
    borderColor: Colors.PastelBlue,
    marginRight: hp(1.2),
    height: 40,
    justifyContent: "center",
    alignItems: "center"
  },
  listSelectText: {
    marginHorizontal: hp(1.5),
    fontSize: 16,
    color: Colors.White,
    fontFamily: "Manrope-SemiBold",
  },
  listTabText: {
    marginHorizontal: hp(1.5),
    fontSize: 16,
    color: Colors.BlueGray,
    fontFamily: "Manrope-SemiBold",
  },
  ethnicityContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(1.4),
    flexDirection: "row",
    alignItems: "center",
    flexWrap: 'wrap'
  },
  ethnicitySelectWrap: {
    borderRadius: 8,
    backgroundColor: Colors.Purple,
    borderWidth: 1,
    borderColor: Colors.Purple,
    marginRight: hp(1.2),
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: hp(1.5)
  },
  ethnicityTabWrap: {
    borderRadius: 8,
    backgroundColor: Colors.White,
    borderWidth: 1,
    borderColor: Colors.PastelBlue,
    marginRight: hp(1.2),
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: hp(1.5)
  },
  ethnicitySelectText: {
    marginHorizontal: hp(1.5),
    fontSize: 16,
    color: Colors.White,
    fontFamily: "Manrope-SemiBold",
  },
  ethnicityTabText: {
    marginHorizontal: hp(1.5),
    fontSize: 16,
    color: Colors.BlueGray,
    fontFamily: "Manrope-SemiBold",
  },

  buttonWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(3),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp(2)
  },

  resetButton: {
    width: (widthScreen / 1.15) / 2.8,
    height: 55,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.IceBlue,
  },
  resetText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 16,
    color: Colors.RegentGrey,
  },
  applyButton: {
    width: (widthScreen / 1.15) / 1.65,
    height: 55,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.Purple,
  },
  applyText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 16,
    color: Colors.White,
  },
});
export default styles;