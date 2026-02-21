import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  backgroundWrapper: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.5)',
    width: widthScreen / 1.2,
    alignSelf: "center",
    marginTop: hp(3),
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.White,
    width: widthScreen,
    alignSelf: "center",
    marginTop: hp(2),
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  contentContainer: {
    flex: 0.75,
    marginTop: hp(1),
  },
  bottomContainer: {
    flex: 0.25,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  segmentContainer: {
    marginBottom: hp(1.5)
  },


  dataContainer: {
    marginTop: hp(2.5),
    width: widthScreen / 1.15,
    alignSelf: 'center',
  },
  headerText: {
    fontSize: 22,
    color: Colors.DarkNero,
    fontFamily: "Manrope-Bold",
  },
  descriptionWrap: {
    marginTop: hp(1),
  },
  descriptionText: {
    fontSize: 14,
    color: Colors.RegentGrey,
    fontFamily: "Manrope-Medium",
  },

  profileContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp("7%"),
    alignItems: "center",
    justifyContent: "center",
  },
  profileAvatarWrap: {
    width: 173,
    alignSelf: "center",
    height: 173,
    borderRadius: 100,
    backgroundColor: Colors.IceBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  userIcon: {
    width: 53.74,
    alignSelf: "center",
    height: 66.9,
  },
  profileText: {
    fontSize: 14,
    color: Colors.RegentGrey,
    fontFamily: "Manrope-Medium",
    marginTop: hp(1.5),
    textAlign: "center"
  },

  profilePicIcon: {
    width: 173,
    alignSelf: "center",
    height: 173,
    // resizeMode: "contain",
    borderRadius: 100,
  },
  retakeButton: {
    marginTop: hp(2),
    width: 153,
    alignSelf: "center",
    height: 50,
    borderRadius: 28,
    backgroundColor: Colors.IceBlue,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  retakeIcon: {
    width: 18.84,
    height: 18,
    marginRight: hp(0.7)
  },
  retakeText: {
    fontSize: 15,
    color: Colors.BlueGray,
    fontFamily: "Manrope-SemiBold",
    marginLeft: hp(0.7)
  },

  beforeAddPicWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginBottom: hp("4%"),
    alignItems: "center",
    justifyContent: "center",
  },

  photoButton: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.Purple,
    height: hp(6),
    borderWidth: 1,
    borderColor: Colors.Purple,
    marginBottom: hp(2),
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  photoText: {
    fontSize: 15,
    color: Colors.White,
    fontFamily: "Manrope-SemiBold",
  },
  galleryButton: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.White,
    height: hp(6),
    borderWidth: 1,
    borderColor: Colors.Purple,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  galleryText: {
    fontSize: 15,
    color: Colors.Purple,
    fontFamily: "Manrope-SemiBold",
  },

  bottomWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginBottom: hp("4%"),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  backButton: {
    width: 54,
    height: 54,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.IceBlue,
  },

  nextButton: {
    width: 120,
    height: 54,
    backgroundColor: Colors.Purple,
    borderRadius: 32,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: hp(1.8),
    color: Colors.White,
    fontFamily: "Helvetica-Bold",
  },

  nextIcon: {
    color: Colors.White,
    marginLeft: hp(1)
  }


});
export default styles;