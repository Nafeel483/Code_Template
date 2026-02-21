import { StyleSheet, Dimensions } from 'react-native';
import Colors from '../../Styles/Colors';


const SIZE = {
  main: 56,
  small: 35,
  plus: 35,
};


const styles = StyleSheet.create({
  container: {
    width: 120,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.White,
    position: 'absolute',
  },
  avatarTopLeft: {
    top: 0,
    left: 22,
  },
  avatarTopRight: {
    top: 0,
    right: 20,
  },
  avatarBottomLeft: {
    bottom: 0,
    left: 22,
  },
  mainAvatar: {
    width: 54,
    height: 54,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.White,
    zIndex: 2,
  },
  plusCircle: {
    width: 32,
    height: 32,
    borderRadius: 100,
    backgroundColor: Colors.White,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
    right: 20,
    zIndex: 2,
  },
  plusText: {
    fontSize: 11,
    color: Colors.BlueGray,
    fontFamily: "Manrope-Medium",
  },
});
export default styles;