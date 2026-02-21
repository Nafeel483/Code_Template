import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  listMain: {
    flex: 1,
    width: widthScreen,
    alignSelf: 'center',
  },
  listContainer: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.White,
    height: hp(6),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.Nero,
    borderRadius: 12,
  },
  listWrapper: {
    width: '90%',
    alignSelf: "center",
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  listText: {
    fontSize: 16,
    color: Colors.RegentGrey,
    fontFamily: "Manrope-SemiBold",
  },
  listRightWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listTextSelect: {
    fontSize: 16,
    color: Colors.Nero,
    fontFamily: "Manrope-Bold",
    marginRight: hp(1)
  },


  modalMainContainer: {
    flex: 1,
    justifyContent: 'center'
  },
  modalContainer: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
    borderRadius: 12,
    height: heightScreen / 1.5,
    overflow: "hidden",
    // marginBottom: hp(-4),
    backgroundColor: Colors.White,
  },
  listItemWrapper: {
    marginTop: hp(2),
  },
  optionMain: {
    width: "90%",
    alignSelf: "center",
    borderBottomWidth: 1,
    borderBottomColor: Colors.IceBlue
  },
  option: {
    width: "90%",
    alignSelf: "center",
    marginTop: hp(2),
    marginBottom: hp(2),
  },
  optionText: {
    fontSize: 16,
    color: Colors.RegentGrey,
    fontFamily: "Manrope-SemiBold",
  },
  closeButton: {
    marginTop: 15,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#007BFF',
    fontSize: 16,
  },
  line: {
    height: 0.5,
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.PastelBlue,
  }
});
export default styles;