import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: "space-around",
  },
  segment: {
    width: hp(4.5),
    borderRadius: 6.5,
  },

});
export default styles;