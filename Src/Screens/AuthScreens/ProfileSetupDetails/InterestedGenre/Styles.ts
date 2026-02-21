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
  toogleContainer: {
    marginTop: hp(1.5),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  switch: {
    transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }], // make it small
  },
  toogleText: {
    fontSize: 15,
    color: Colors.BlueGray,
    fontFamily: "Manrope-SemiBold",
    lineHeight: 23,
    marginLeft: hp(1)
  },
  noticeText: {
    fontSize: 12,
    color: Colors.BlueGray,
    fontFamily: "Manrope-Medium",
    marginLeft: hp(1.2),
    width: "90%"
  },

  listContainerSelect: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.White,
    height: hp(6),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.Nero,
    borderRadius: 12,
  },
  listContainer: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.White,
    height: hp(6),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.PastelBlue,
    borderRadius: 12,
  },
  listWrapper: {
    width: '90%',
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listTextSelect: {
    fontSize: 16,
    color: Colors.Nero,
    fontFamily: "Manrope-SemiBold",
  },
  listText: {
    fontSize: 16,
    color: Colors.RegentGrey,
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