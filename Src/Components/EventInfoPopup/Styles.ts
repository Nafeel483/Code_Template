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
    backgroundColor: Colors.White,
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

  mainHeaderImage: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    height: hp(23),
    marginTop: hp(2)
  },
  borderStyle: {
    borderRadius: 12,
  },
  imageWrapper: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 12,
  },
  inviteContainer: {
    marginTop: hp(-3),
    width: widthScreen / 1.3,
    alignSelf: "center",
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.GhostWhite,
    shadowColor: "rgba(0, 0, 0, 0.3)",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1,
  },
  inviteWrapper: {
    width: "85%",
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  avatar: {
    width: hp(3),
    height: hp(3),
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.White,
    marginLeft: -8,
  },
  extraCircle: {
    width: hp(3),
    height: hp(3),
    borderRadius: 100,
    backgroundColor: Colors.IceBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  moreText: {
    fontSize: 11,
    color: Colors.Nero,
    fontFamily: "Manrope-Medium",
  },

  inviteButton: {
    width: 81,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    backgroundColor: Colors.Nero
  },
  inviteText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 12,
    color: Colors.White,
  },


  mainWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2),
  },
  titleText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 22,
    color: Colors.Nero,
  },
  eventListContaier: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: hp(2),
  },
  eventLeftWrap: {
    flexDirection: "row",
    alignItems: "center",
  },
  eventIcon: {
    width: 42,
    height: 42,
    borderRadius: 100,
  },
  eventDataWrap: {
    marginLeft: hp(1.5)
  },
  priceText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 15,
    color: Colors.Nero,
  },
  ticketText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 15,
    color: Colors.Nero,
  },
  eventTitle: {
    fontFamily: 'Manrope-Bold',
    fontSize: 15,
    color: Colors.Nero,
  },
  descriptionText: {
    marginTop: hp(0.3),
    fontFamily: 'Manrope-Medium',
    fontSize: 12,
    color: Colors.BlueGray,
  },
  mapButton: {
    width: 81,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    backgroundColor: Colors.White,
    borderWidth: 1,
    borderColor: Colors.Nero
  },
  mapText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 12,
    color: Colors.Nero,
  },

  organizeContaier: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(2),
  },
  organizeWrap: {
    marginLeft: hp(1.5)
  },
  organizeText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 12,
    color: Colors.BlueGray,
    marginBottom: hp(0.3)
  },
  organizerName: {
    fontFamily: 'Manrope-Bold',
    fontSize: 15,
    color: Colors.Nero,
  },
  organizerIcon: {
    width: 42,
    height: 42,
    borderRadius: 100,
  },

  divider: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2),
    height: hp(0.2),
    backgroundColor: Colors.IceBlue
  },

  aboutTitle: {
    marginTop: hp(2),
    marginBottom: hp(2),
    fontFamily: 'Manrope-Bold',
    fontSize: 15,
    color: Colors.Nero,
  },
  aboutDescription: {
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    color: Colors.BlueGray,
  },
  reserveButton: {
    marginTop: hp(3),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.Purple,
    height: hp(6),
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: hp(3)
  },
  reserveText: {
    fontSize: 15,
    color: Colors.White,
    fontFamily: "Manrope-SemiBold",
  },

  confirmButton: {
    marginTop: hp(3),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.BlueGray,
    height: hp(6),
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: hp(3)
  },

})
export default styles;