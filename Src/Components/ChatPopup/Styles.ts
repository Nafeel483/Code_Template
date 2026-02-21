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
    maxHeight: '97%',
    marginBottom: hp(-4),
    backgroundColor: Colors.White,
  },
  line: {
    width: 32.26,
    alignSelf: "center",
    height: hp(0.3),
    borderRadius: 30,
    backgroundColor: Colors.PastelBlue,
    marginTop: hp(1)
  },

  headerWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2),
  },

  mainWrapper: {
    width: widthScreen,
    alignSelf: "center",
    marginTop: hp(0.5),
    height: hp(35)
  },
  title: {
    fontFamily: 'Manrope-Bold',
    fontSize: 16,
    color: Colors.Nero,
  },
  leaveText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 16,
    color: Colors.RegentGrey,
  },


  bottomContainer: {
    backgroundColor: Colors.White,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    width: widthScreen,
    alignSelf: "center",
    shadowRadius: 5,
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowColor: 'rgba(20, 20, 16, 0.3)',
    elevation: 4,
  },
  bottomWrapper: {
    width: widthScreen,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: hp(4),
  },

  suggestContainer: {
    width: widthScreen / 1.07,
    alignSelf: "flex-end",
  },
  suggestWrap: {
    marginBottom: hp(2),
    marginTop: hp(2),
    borderRadius: 20,
    backgroundColor: Colors.IceBlue,
    borderWidth: 1,
    borderColor: Colors.White,
    marginRight: hp(1.2),
  },
  suggestText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 13,
    color: Colors.BlueGray,
    marginVertical: hp(1),
    marginHorizontal: hp(1.5)
  },

  questionContainer: {
    marginTop: hp(2),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    marginBottom: hp(1)
  },
  questionHead: {
    fontFamily: 'Manrope-Bold',
    fontSize: 14,
    color: Colors.Purple,
  },

  listContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(1),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.PastelBlue,
    backgroundColor: Colors.White
  },
  listWrapper: {
    marginTop: hp(1.5),
    marginBottom: hp(1.5),
    width: "90%",
    alignSelf: "center",
  },
  listText: {
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    color: Colors.Nero,
  },
  checkIcon: {
    position: "absolute",
    top: hp(-1),
    right: hp(-1),
    zIndex: 1
  },

  wrapper: {
    flexDirection: 'row',
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.White,
    height: hp(6),
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.Pale,
    borderRadius: 30,
    marginBottom: hp(2),
  },
  textInput: {
    flex: 1,
    fontFamily: 'Manrope-Medium',
    fontSize: 14,
    color: Colors.Nero,
    marginLeft: hp(2)
  },
  inputRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoStyle: {
    width: 32,
    height: 32,
    marginRight: hp(1.5)
  },
  sendIcon: {
    width: 38,
    height: 38,
    marginRight: hp(1)
  }
})
export default styles;