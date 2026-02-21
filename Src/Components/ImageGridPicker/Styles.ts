import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const SCREEN_WIDTH = Dimensions.get('window').width;
const ITEM_SIZE = (SCREEN_WIDTH - 65) / 3; // Adjust padding/margin as needed

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH / 1.15,
    alignSelf: "center",
    marginTop: hp(2),
  },
  imageBox: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    backgroundColor: Colors.IceBlue,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    overflow: 'hidden',
    // marginBottom: hp(1)
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },

  imageMainWrap: {
    justifyContent: 'space-between',
    marginBottom: 5
  }

});
export default styles;