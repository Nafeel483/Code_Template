import { StyleSheet } from 'react-native';
import Colors from '../../Styles/Colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
  chatMessageWrapper: {
    // flexDirection: 'row',
    justifyContent: "flex-end",
    // paddingBottom: 10,
    marginTop: hp(1.5)
  },
  receivedWrapper: {
    justifyContent: "flex-start",
    marginTop: hp(1.5),
  },
  chatMessageInner: {
    flexDirection: 'row-reverse',
    alignItems: "flex-end"

  },
  receivedInnerWrapper: {
    // width: '60%',
    flexDirection: 'row',
    alignItems: "flex-end"
  },
  receivedAvatar: {
    justifyContent: "flex-end",
  },
  avatarName: {
    width: 32,
    marginRight: hp(1.5)
  },

  DateWrapper: {
    // marginLeft: hp(1),
    fontSize: 10,
    color: Colors.WildBlue,
    fontFamily: "Manrope-Medium",
    marginBottom: hp(0.5)
  },
  dateWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: hp(1),
    justifyContent: 'flex-end',
    marginBottom: hp(0.5)
  },
  reDateWrapper: {
    fontSize: 10,
    color: Colors.WildBlue,
    fontFamily: "Manrope-Medium",
    // marginTop: hp(1),
  },

  messageText: {
    fontSize: 14,
    color: Colors.Nero,
    fontFamily: "Manrope-Medium",
  },
  imageStyle: {
    borderRadius: 5,
    // resizeMode: "contain",
    marginBottom: hp(1),
    width: "100%",
    alignSelf: "center",
    height: hp(11)
  },

  innerWrapper: {
    // marginTop: hp(2),
    // marginBottom: hp(2),
    // width: '95%',
    // alignSelf: 'center',
    justifyContent: "flex-end",
    // alignItems: "flex-end",
    marginHorizontal: hp(1.5),
    marginVertical: hp(1.5)
  },
  innerWrapperReceived: {
    marginHorizontal: hp(1.5),
    marginVertical: hp(1.5)
  },
  receivedMain: {
    width: '80%',
    flexDirection: 'row',
    alignItems: "center"
  },
  sendMain: {
    width: '80%',
    flexDirection: "row-reverse",
    alignItems: "center"
  },
  chatMessageHeaderText: {
    borderTopLeftRadius: 2,
    borderTopRightRadius: 17,
    borderBottomLeftRadius: 17,
    borderBottomRightRadius: 17,
    backgroundColor: Colors.IceBlue,
    borderWidth: 1,
    borderColor: Colors.IceBlue,
    maxWidth: '88%',
    marginRight: hp(1)
    // width: hp("85%")
  },
  chatMessageHeaderText1: {
    borderTopLeftRadius: 17,
    borderTopRightRadius: 2,
    borderBottomLeftRadius: 17,
    borderBottomRightRadius: 17,
    borderWidth: 1,
    borderColor: Colors.LightPurple,
    backgroundColor: Colors.LightPurple,
    maxWidth: '85%',
    alignSelf: "flex-end",

  },


});
export default styles;