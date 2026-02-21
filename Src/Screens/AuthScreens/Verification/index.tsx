import React, { useState, useEffect } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  Platform,
  TextInput
} from 'react-native';
import Colors from '../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Styles from './Styles';
import Images from '../../../Styles/Images';
import { SafeAreaView } from 'react-native-safe-area-context';
import SegmentedProgressBar from '../../../Components/ProgressBar';
import OtpCode from '../../../Components/OtpCode';


const Verification = (props: any) => {
  const { navigation } = props;
  const [otp, setOTPValue] = useState<any>("");
  const [invalid, setInvalid] = useState(false)
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [timer, setTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  // useEffect(() => {
  //   let interval: any

  //   if (timer > 0) {
  //     interval = setInterval(() => {
  //       setTimer((prevTimer) => prevTimer - 1);
  //     }, 1000);
  //   } else {
  //     setIsResendDisabled(false);
  //     clearInterval(interval);
  //   }

  //   return () => clearInterval(interval);
  // }, [timer]);

  const addOtp = (num: any) => {
    setOTPValue(num)
    setInvalid(false)
  }

  const submit = () => {
    navigation.navigate("ProfileSetupDetails")
  }

  return (

    <SafeAreaView style={Styles.safeAreaContainer} edges={['left', 'right', 'top']}>
      <StatusBar barStyle={'dark-content'} />
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
        enableOnAndroid={true} extraHeight={80} extraScrollHeight={80}
        enableAutomaticScroll={(Platform.OS === 'ios')}
        contentContainerStyle={Styles.safeAreaContainer}>
        <View style={Styles.mainContainer}>
          <View style={Styles.backgroundWrapper}>

            <View style={Styles.overlay}>
              <View style={Styles.card}>
                <View style={Styles.contentContainer}>

                  <View style={Styles.segmentContainer}>
                    <SegmentedProgressBar
                      totalSegments={7}
                      filledSegments={1}
                      segmentColor={Colors.IceBlue}
                      filledColor={Colors.Purple}
                      segmentHeight={10} />
                  </View>

                  <View style={Styles.dataContainer}>
                    <Text style={Styles.headerText}>{`Enter Verification Code`}</Text>

                    <View style={Styles.descriptionWrap}>
                      <Text style={Styles.descriptionText}>{`We have sent you a verification on +1 20340343`}</Text>
                    </View>
                  </View>

                  {/* OTP Code Input */}
                  <OtpCode setOTP={addOtp} error={invalid} />

                  <Text style={[Styles.receiveText]}>{`Haven’t received the code yet? `}</Text>

                  <TouchableOpacity style={Styles.noAccWrapper}>
                    <Text style={Styles.resendText}>{'Resend code after'}</Text>
                  </TouchableOpacity>

                </View>

                <View style={Styles.bottomContainer}>
                  <View style={Styles.bottomWrapper}>

                    <TouchableOpacity onPress={() => { navigation.goBack() }} style={Styles.backButton}>
                      <Ionic name={"arrow-back"} size={20} color={Colors.BlueGray} />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => { submit() }} style={Styles.nextButton}>
                      <Text style={Styles.buttonText}>{`Next`}</Text>
                      <Ionic name={"arrow-forward"} size={20} style={Styles.nextIcon} />
                    </TouchableOpacity>

                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

export default Verification;