import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    // width: 80
    marginRight: hp(1.5),
  },
  imageContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  profileImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  micIcon: {
    width: 21,
    height: 21,
    position: "absolute",
    top: hp(-1.5),
    backgroundColor: Colors.IceBlue,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.White,
    zIndex: 1
  },
  checkIcon: {
    position: "absolute",
    bottom: -7,
    right: 0,
    zIndex: 1
  },
  roleText: {
    marginTop: hp(1),
    fontSize: 12,
    color: Colors.Nero,
    fontFamily: "Urbanist-SemiBold",
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(1),
  },
  nameText: {
    fontSize: 15,
    color: Colors.Nero,
    fontFamily: "Urbanist-SemiBold",
  },
  dot: {
    fontSize: 15,
    color: Colors.Nero,
    fontFamily: "Urbanist-SemiBold",
  },
  ageText: {
    fontSize: 12,
    color: Colors.Purple,
    fontFamily: "Urbanist-SemiBold",
  },
  star: {
    marginLeft: hp(0.4)
  },
  locationText: {
    marginTop: hp(0.5),
    fontSize: 12,
    color: Colors.Nero,
    fontFamily: "Urbanist-Regular",
  },
  icon: {
     marginLeft: hp(0.4),
    width: 18,
    height: 18,
    resizeMode: "contain"
  },
});
export default styles;