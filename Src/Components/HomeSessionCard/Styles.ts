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
    alignItems: 'center',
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
  speakerText: {
    marginLeft: 5,
    fontSize: 12,
    color: Colors.BlueGray,
    fontFamily: "Manrope-Medium",
  },

  avatarGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.White,
    marginLeft: -8,
  },
  moreCircle: {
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
    color: Colors.BlueGray,
    fontFamily: "Manrope-Medium",
  },
  signalIcon: {
    width: 18,
    height: 18
  }
});
export default styles;