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

  headerWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp(2.5),
    marginBottom: hp(2)
  },

  titleText: {
    fontFamily: "Urbanist-Medium",
    fontSize: 18,
    color: Colors.Nero,
  },


  mainWrapper: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginBottom: hp("6%")
  },
  listContainer: {
    width: widthScreen / 1.15,
    alignSelf: "center",
    marginTop: hp(2),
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
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  okButton: {
    marginTop: hp(4),
    width: widthScreen / 1.15,
    alignSelf: 'center',
    backgroundColor: Colors.Purple,
    height: hp(6),
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  okText: {
    fontSize: 15,
    color: Colors.White,
    fontFamily: "Manrope-SemiBold",
  },
  icon: {
    marginRight: hp(1),
    width: 20,
    height: 20,
    resizeMode: "contain"
  },
  listText: {
    fontFamily: "Urbanist-Medium",
    fontSize: 16,
    color: Colors.JetBlack,
  },
  listDescription: {
    marginTop: hp(1),
    fontFamily: "Urbanist-Regular",
    fontSize: 12,
    color: Colors.Manatee,
  },
  checkIcon: {
    position: "absolute",
    top: hp(-1),
    right: hp(-1),
    zIndex: 1
  },

})
export default styles;