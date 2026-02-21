import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  modalMainContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    width: widthScreen,
    alignSelf: 'center',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: "hidden",
    marginBottom: hp(-4),
    backgroundColor: Colors.White,
  },
  line: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    height: hp(0.1),
    backgroundColor: Colors.PastelBlue
  },

  headerWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2),
    marginBottom: hp(2)
  },
  cancelText: {
    fontFamily: 'Manrope-Regular',
    fontSize: 18,
    color: Colors.RegentGrey,
  },
  confirmText: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 18,
    color: Colors.Nero,
  },

  mainWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(1.5),
    marginBottom: hp("6%")
  },


})
export default styles;