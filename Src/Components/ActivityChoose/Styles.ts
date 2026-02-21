import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: 'row',
    flexWrap: 'wrap',
    // justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2),
  },
  activityWrap: {
    borderRadius: 12,
    marginBottom: hp(1.5),
    marginRight: hp(0.9),
    backgroundColor: Colors.IceBlue,
    borderWidth: 1,
    borderColor: Colors.IceBlue,
  },
  activityInner: {
    marginHorizontal: hp(0.8),
    marginVertical: hp(0.8),
    flexDirection: "row",
    alignItems: "center"
  },
  iconStyle: {
    width: 20,
    height: 20,
    marginRight: hp(0.4),
  },
  activityTitle: {
    fontFamily: "Manrope-Medium",
    fontSize: 15,
    color: Colors.BlackMetal,
    marginRight: hp(0.3)
  },
  activitySelTitle: {
    fontFamily: "Manrope-Medium",
    fontSize: 15,
    color: Colors.White,
    marginRight: hp(0.3)
  },


});
export default styles;