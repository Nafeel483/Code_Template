import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  card: {
    marginTop: hp(1.3),
    backgroundColor: Colors.IceBlue,
    borderRadius: 10,
    width: widthScreen / 1.15,
    alignSelf: "center",
  },
  cardContent: {
    width: "90%",
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
    marginTop: hp(1.5),
    marginBottom: hp(1.5)
  },
  leftContainer: {
    width: "80%",
  },
  title: {
    fontSize: 16,
    color: Colors.Nero,
    fontFamily: "Manrope-Bold",
  },
  dateEventContainer: {
    marginTop: hp(1),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  speakerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  speakerText: {
    marginLeft: 5,
    fontSize: 12,
    color: Colors.BlueGray,
    fontFamily: "Manrope-Medium",
  },

  dotIcon: {
    color: Colors.LavenderGray,
    marginLeft: hp(0.5),
    marginRight: hp(0.5)
  },

  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    marginTop: hp(1.3),
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.White,
    marginLeft: -8,
  },
  extraCircle: {
    width: 32,
    height: 32,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -8,
  },
  moreText: {
    fontSize: 11,
    color: Colors.Nero,
    fontFamily: "Manrope-Medium",
  },
  calendarIcon: {
    width: 14.35,
    height: 15.96
  },
  pinIcon: {
    width: 14,
    height: 16
  }
});
export default styles;