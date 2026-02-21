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
    alignItems: "center",
    marginTop: hp(2),
  },
  dataWrapper: {
    marginLeft: hp(1.2)
  },

  picIcon: {
    width: 46,
    height: 46,
    borderRadius: 100,
    resizeMode: "contain",
  },

  headWrapper: {
    flexDirection: 'row',
    alignItems: "center",
  },
  nameText: {
    marginRight: hp(0.3),
    fontSize: 15,
    color: Colors.Nero,
    fontFamily: "Urbanist-SemiBold",
  },
  createdAt: {
    fontSize: 12,
    color: Colors.RegentGrey,
    fontFamily: "Urbanist-Medium",
  },
  commentText: {
    marginTop: hp(0.4),
    fontSize: 15,
    color: Colors.BlueGray,
    fontFamily: "Urbanist-Medium",
  },

});
export default styles;