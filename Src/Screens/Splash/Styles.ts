import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  screenContainer: {
    width: widthScreen,
    height: heightScreen,
    alignSelf: "center"
  },
  mainContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logoWrapper: {
    justifyContent: "center",
    alignItems: "center",
  },
  logoIcon: {
    width: 70.52,
    height: 54.18,
    resizeMode: "contain",
    alignSelf: "center"
  },
  appNameWrap: {
    marginTop: hp(1.5),
    justifyContent: "center",
    alignItems: "center",
  },
  nameText: {
    fontSize: 30,
    color: Colors.Purple,
    fontFamily: "Urbanist-Medium",
  },

});
export default styles;