import { StyleSheet, Dimensions } from 'react-native';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({

  headerContainer: {
    width: widthScreen / 1.12,
    alignSelf: 'center',
    marginTop: hp(2),
    marginBottom: hp(4)
    // flexDirection: "row",
    // justifyContent: "space-between",
    // alignItems: "center",
    // paddingHorizontal: hp(7)
  },
  codeFieldRoot: { marginTop: hp(0) },
  cellRoot: {
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
  },
  cellText: {
    fontSize: 22,
    textAlign: 'center',
    fontFamily: "Manrope-Bold",
  },
  focusCell: {
    borderWidth: 1,
    borderRadius: 12
  },


});
export default styles;