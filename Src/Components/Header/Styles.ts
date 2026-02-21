import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  mainContainer: {
    width: widthScreen,
    alignSelf: "center",
  },
  container: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2),
    marginBottom: hp(1)
  },
  leftWrapper: {
    flexDirection: 'row',
    alignItems: "center",
  },
  rightWrapper: {
    flexDirection: 'row',
    alignItems: "center",
  },
  logoIcon: {
    width: 49,
    height: 37.64,
    resizeMode: "contain",
  },
  nameText: {
    marginLeft: hp(1),
    fontSize: 22,
    color: Colors.Purple,
    fontFamily: "Urbanist-Medium",
  },
  notifyWrap: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    width: 17,
    height: 20
  },
  addWrap: {
    marginLeft: hp(1.5),
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },
  searchWrap: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },
  profileText: {
    fontSize: 32,
    color: Colors.Purple,
    fontFamily: "Urbanist-Regular",
  },
});
export default styles;