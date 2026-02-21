import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  listMainContainer: {
    width: widthScreen / 1.07,
    alignSelf: 'flex-end',

    // flexDirection: "row",
    alignItems: "center",
  },
  listContainer: {
    marginTop: hp(2),
    marginRight: hp(2)
    // height: 80,
  },

  listHeadPic: {
    width: hp(7),
    height: hp(7),
    borderRadius: 100,
    alignSelf: "center"
  },

  infoWrap: {
    marginTop: hp(1),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5
  },
  nameText: {
    fontSize: 12,
    fontFamily: "Manrope-Bold",
    color: Colors.Nero,
  },
  ageText: {
    fontSize: 12,
    fontFamily: "Manrope-Regular",
    color: Colors.Nero,
  },
});
export default styles;