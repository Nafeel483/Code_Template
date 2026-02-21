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
    width: widthScreen / 1.2,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginTop: hp('5%'),
  },
  titleText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 22,
    color: Colors.Nero,
    textAlign: "center"
  },
  descriptionText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    color: Colors.RegentGrey,
    textAlign: "center",
     marginTop: hp(1.5),
  },

  mainWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(1.5),
    marginBottom: hp("6%")
  },
  buttonWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2.5),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp(2)
  },

  cancelButton: {
    width: (widthScreen / 1.15) / 2.2,
    height: 50,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.IceBlue,
  },
  cancelText: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 16,
    color: Colors.Nero,
  },
  confirmButton: {
    width: (widthScreen / 1.15) / 2.2,
    height: 50,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.Nero,
  },
  confirmText: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 16,
    color: Colors.White,
  },

})
export default styles;