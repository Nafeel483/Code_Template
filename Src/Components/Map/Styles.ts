import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';

import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const widthScreen = Dimensions.get('window').width;
const heightScreen = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    height: 340,
    width: widthScreen / 1.15,
    alignSelf: "center",
    borderRadius: 16,
    marginTop: hp(2),
    marginBottom: hp(1.5)
    // justifyContent: 'flex-end',
    // alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
    height: 340,
    width: widthScreen / 1.15,
    borderRadius: 16,
  },
  mainHeadContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },




  customMarker: {
    width: 118,
    height: 40,
    alignItems: 'center',
    justifyContent: "center",
  },
  markerTitle: {
    color: Colors.White,
    fontFamily: 'Manrope-Medium',
    fontSize: hp(1.5),
  },

  geolocateContainer: {
    width: widthScreen / 1.15,
    alignSelf: 'center',
    marginBottom: hp(2.5)
  },
  geolocateWrap: {
    width: '90%',
    alignSelf: "center",
    height: 40,
    borderRadius: 8,
    backgroundColor: Colors.White,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  pinStyle: {
    width: 24,
    height: 24,
    marginRight: hp(0.5)
  },
  geolocateText: {
    color: Colors.Nero,
    fontFamily: 'Manrope-SemiBold',
    fontSize: 15,
    marginLeft: hp(0.5)
  },

});
export default styles;