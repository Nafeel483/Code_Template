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
    // overflow: "hidden",
    marginBottom: hp(-2),
    backgroundColor: Colors.White,
  },
  line: {
    width: widthScreen / 1.12,
    alignSelf: "center",
    height: hp(0.1),
    backgroundColor: Colors.PastelBlue,
    marginTop: hp(0.5),
  },

  headerWrapper: {
    width: widthScreen / 1.12,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2),
    marginBottom: hp(2)
  },

  leaveText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 16,
    color: Colors.Orange,
  },

  scrollContent: {
    marginBottom: hp("10%")
  },

  card: {
    marginTop: hp(1.3),
    backgroundColor: Colors.IceBlue,
    borderRadius: 10,
    width: widthScreen / 1.12,
    alignSelf: "center",
    marginBottom: hp(1)
  },
  cardContent: {
    width: "90%",
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(1.5),
    marginBottom: hp(1.5)
  },
  textContainer: {
    flex: 1,
    marginRight: hp(1.5),
  },
  title: {
    fontSize: 16,
    color: Colors.Nero,
    fontFamily: "Manrope-Bold",
  },
  speakerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(0.5),
  },
  signalIcon: {
    width: 18,
    height: 18
  },
  speakerText: {
    marginLeft: 5,
    fontSize: 12,
    color: Colors.BlueGray,
    fontFamily: "Manrope-Medium",
  },
  shareWrap: {
    width: 38,
    height: 38,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },


  mainWrapper: {
    width: widthScreen / 1.12,
    alignSelf: "center",
    marginTop: hp(2),
  },
  listContainer: {
    marginTop: hp(2),
    marginBottom: hp(2)
  },
  listWrapper: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginBottom: hp(1.5)
  },
  listTitle: {
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    color: Colors.RegentGrey,
  },
  bottomContainer: {
    backgroundColor: Colors.White,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    width: widthScreen,
    alignSelf: "center",
    height: 110,
    justifyContent: "center",
    alignItems: "center",
    shadowRadius: 5,
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowColor: 'rgba(20, 20, 16, 0.3)',
    elevation: 4,
  },
  bottomWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  rightWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  chatButton: {
    width: 74,
    height: 51,
    borderRadius: 30,
    backgroundColor: Colors.IceBlue,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  chatIcon: {
    marginRight: hp(1),
    color: Colors.BlueGray
  },
  chatText: {
    fontSize: 15,
    color: Colors.BlueGray,
    fontFamily: "Urbanist-SemiBold",
  },
  askJoinText: {
    marginRight: hp(1),
    fontFamily: 'Manrope-SemiBold',
    fontSize: 12,
    color: Colors.Nero,
  },
  addWrap: {
    width: hp(5.5),
    height: hp(5.5),
    borderRadius: 100,
    backgroundColor: Colors.Purple,
    justifyContent: "center",
    alignItems: "center",
  },
  handIconWrap: {
    width: hp(5.1),
    height: hp(5.1),
    borderRadius: 100,
    backgroundColor: Colors.Purple,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: hp(1.5)
  },
  icon: {
    width: 16,
    height: 16
  }

})
export default styles;