import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  Text,
  ImageBackground,
  StatusBar,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
  PermissionsAndroid
} from 'react-native';
import Styles from './Styles';
import Images from '../../../Styles/Images';
import Colors from "../../../Styles/Colors";
import BuyPremiumPopup from '../../../Components/BuyPremiumPopup';
// import RNCallKeep from 'react-native-callkeep';
// import { v4 as uuidv4 } from 'uuid';
// import { setupCallKeep } from '../../../Utils/Callkeep';

export type Props = {
  navigation: any;
};


const InCall = (props: any) => {
  const { navigation, route } = props;
  const currendUser = route?.params?.dataItem;
  const [isCalling, setIsCalling] = useState(true);
  const [currentCallId, setCurrentCallId] = useState<string | null>(null);
  let sec = 600;
  const [secondsLeft, setSecondsLeft] = useState(5);

  const [subscriibeModel, setSubscriibeModel] = useState(false);


  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;


  // 2️⃣ Initialize on mount
  // useEffect(() => {
  //   setupCallKeep();

  //   RNCallKeep.addEventListener('endCall', ({ callUUID }) => {
  //     // console.log('Call ended:', callUUID);
  //     endCall();
  //   });

  //   return () => {
  //     RNCallKeep.removeEventListener('endCall');
  //   };
  // }, []);

  // 3️⃣ Timer countdown
  useEffect(() => {
    if (isCalling && secondsLeft == 0) {
      setSubscriibeModel(true)
    }
    else if (isCalling && secondsLeft > 0) {
      const interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isCalling, secondsLeft]);

  // const startCall = () => {
  //   const callId = uuidv4();
  //   setCurrentCallId(callId);
  //   RNCallKeep.startCall(callId, '1234567890', 'Gwen Stacy');
  //   setIsCalling(true);
  //   setSecondsLeft(600); // reset timer
  // };

  // const endCall = () => {
  //   if (currentCallId) {
  //     RNCallKeep.endCall(currentCallId);
  //   }
  //   setIsCalling(false);
  //   setCurrentCallId(null);
  // };

  const closePremiumModel = () => {
    setSubscriibeModel(false)
    navigation.goBack()
  }

  const confirmPremiumPkg = () => {
    setSubscriibeModel(false)
    navigation.goBack()
  }

  return (
    <SafeAreaView style={Styles.backgroundWrapper}>
      <StatusBar barStyle={"dark-content"} />
      <View style={Styles.mainContainer}>

        <View style={Styles.headContainer}>
          <View style={Styles.timeWrapper}>
            <Text style={Styles.timeText}>{formattedTime}</Text>
          </View>
          <Text style={Styles.description}>{`You have 10 minutes for this call.`}</Text>
        </View>

        <View style={Styles.centerContainer}>

          <View style={Styles.userMainBlurView}>
            <View style={Styles.userIconContainer}>
              <View style={Styles.userIconWrap}>
                <Image source={currendUser?.profileImage} style={Styles.userIcon} />
              </View>
            </View>
          </View>

          <View style={Styles.userInfo}>
            <Text style={Styles.userNameText}>{currendUser?.fullName}</Text>
            <Text style={Styles.ageText}>{currendUser?.age}</Text>
          </View>
          {/* <Text style={Styles.timeText}>{Timer.getMinutes(time)}</Text> */}

        </View>


        <View style={Styles.bottomContainer}>
          <View style={Styles.bottomContent}>

            <TouchableOpacity>
              <Image source={Images.video} style={Styles.iconStyle} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { navigation.goBack() }}>
              <Image source={Images.hangUp} style={Styles.endIcon} />
            </TouchableOpacity>

            <TouchableOpacity>
              <Image source={Images.offMic} style={Styles.iconStyle} />
            </TouchableOpacity>

          </View>
        </View>


        {
          subscriibeModel == true && (
            <BuyPremiumPopup open={subscriibeModel} close={closePremiumModel} confirm={confirmPremiumPkg} />
          )
        }
      </View>
    </SafeAreaView>
  );
}

export default InCall;