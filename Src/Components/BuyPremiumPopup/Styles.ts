import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  modalMainContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    width: widthScreen,
    alignSelf: 'center',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: heightScreen / 1.11,
    marginBottom: hp(-4),
    overflow: "hidden",
    backgroundColor: Colors.IceBlue,
  },
  line: {
    width: 32.26,
    alignSelf: "center",
    height: hp(0.3),
    borderRadius: 30,
    backgroundColor: Colors.PastelBlue,
    marginTop: hp(1)
  },
  scrollContent: {
    marginBottom: hp("8%")
  },
  headerWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2.5),
    marginBottom: hp(2)
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: "center",
    backgroundColor: Colors.White
  },
  mainWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(1),
  },
  titleDataWrapper: {
    width: widthScreen / 1.2,
    alignSelf: "center",
    marginTop: hp(1),
  },
  titleText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 20,
    color: Colors.Nero,
    textAlign: "center"
  },
  descriptionText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    color: Colors.BlueGray,
    textAlign: "center",
    marginTop: hp(1),
  },
  premiumContainer: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: "center",
    borderRadius: 15,
    backgroundColor: Colors.White,
  },
  premiumWrap: {
    marginTop: hp(2),
    marginBottom: hp(2.5)
  },

  includeWrapper: {
    width: 118,
    height: 32,
    alignSelf: "center",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.Purple,
    marginBottom: hp(1)
  },
  includeText: {
    fontSize: 12,
    fontFamily: "Manrope-Medium",
    color: Colors.White,
  },

  listContainer: {
    marginTop: hp(1.8),
    width: "85%",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  listTitle: {
    fontSize: 16,
    fontFamily: "Manrope-Medium",
    color: Colors.Nero,
  },
  icon: {
    width: 16,
    height: 16
  },

  cardContainer: {
    width: widthScreen / 1.07,
    alignSelf: "flex-end",
    marginTop: hp(1),
    marginBottom: hp(1)
  },
  cardWrap: {
    marginBottom: hp(2),
    marginTop: hp(1),
    borderRadius: 14,
    backgroundColor: Colors.White,
    borderWidth: 1,
    borderColor: Colors.White,
    marginRight: hp(2),
    width: 146,
  },
  cardInner: {
    width: "90%",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginTop: hp(1.5),
    marginBottom: hp(1.5)
  },
  cardTitle: {
    fontSize: 48,
    fontFamily: "Manrope-Bold",
    color: Colors.Nero,
    textAlign: "center",
    marginBottom: hp(0.8)
  },
  durationText: {
    fontSize: 18,
    fontFamily: "Manrope-Bold",
    color: Colors.Nero,
    marginBottom: hp(1)
  },
  lifetimeIcon: {
    color: Colors.Nero,
    marginBottom: hp(1.2),
    marginTop: hp(1.5),
  },
  priceWrapper: {
    width: 104,
    height: 32,
    alignSelf: "center",
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.Purple,
  },
  priceText: {
    fontSize: hp(1.6),
    fontFamily: "Manrope-Bold",
    color: Colors.White,
  },
  popularText: {
    fontSize: 10,
    fontFamily: "Manrope-Medium",
    color: Colors.Purple,
    marginTop: hp(0.5),
    textAlign: "center"
  },

})
export default styles;