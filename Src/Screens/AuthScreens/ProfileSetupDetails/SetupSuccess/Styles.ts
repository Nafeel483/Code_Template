import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../../../Styles/Colors';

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
    width: 130,
    height: 130,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: "center",
    alignItems: "center",
  },
  tickIcon: {
    color:Colors.Purple
  },
  appNameWrap: {
    marginTop: hp(1.5),
    justifyContent: "center",
    alignItems: "center",
  },
  nameText: {
    fontSize: 24,
    color: Colors.White,
    fontFamily: "Manrope-ExtraBold",
  },

});
export default styles;