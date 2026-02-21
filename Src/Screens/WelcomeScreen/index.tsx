import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StatusBar,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from 'react-native';
import Styles from './Styles';
import Images from '../../Styles/Images';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import Button from '../../Components/Button';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';


export type Props = {
  navigation: any;
};

const WelcomeScreen = (props: any) => {
  const { navigation } = props;

  const statusBarHeight = getStatusBarHeight();

  const hasNotch = statusBarHeight > 24;


  const continueEmailPhone = () => {
    navigation.navigate("SignUp")
  }

  return (
    <SafeAreaView style={Styles.screenContainer}>
      <StatusBar barStyle={"dark-content"} />
      <View style={Styles.mainContainer}>

        <View style={Styles.headContainer}>
          <View style={Styles.logoWrapper}>
            <Image source={Images.logo} style={Styles.logoIcon} />
          </View>

          <View style={Styles.appNameWrap}>
            <Text style={Styles.nameText}>{`Love Konnection`}</Text>
          </View>
        </View>

        <View style={Styles.centerContainer}>
          <View style={Styles.screenTitleWrap}>
            <Text style={Styles.titleText}>{`Date with `}</Text>
            <Text style={Styles.titleText}>{`a whole new experience`}</Text>
          </View>
        </View>

        <View style={Styles.bottomContainer}>
          {/* Continue Button */}
          <Button nextScreen={() => { continueEmailPhone() }} buttonName={"Continue with Email/Phone"} buttonStyle={Styles.continueButton} titleStyle={Styles.continueText} />

          {/* Social Buttons */}
          <TouchableOpacity style={Styles.socialButton}>
            <Image source={Images.google} style={Styles.socialIcon} />
            <Text style={Styles.socialText}>{`Continue with Google`}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={Styles.socialButton}>
            <Image source={Images.apple} style={Styles.socialIcon} />
            <Text style={Styles.socialText}>{`Continue with Apple`}</Text>
          </TouchableOpacity>

          {/* Log in */}
          <TouchableOpacity onPress={() => { navigation.navigate("Login") }} style={Styles.loginWrap}>
            <Text style={Styles.loginText}>{`Log in`}</Text>
          </TouchableOpacity>

          <View style={[Styles.bottomWrap, {
            marginBottom: hasNotch == true ? hp(4) : hp(2)
          }]}>
            <Text style={Styles.bottomText}>
              <Text style={Styles.bottomText}>{`By Signing up you agree to our `}</Text>
              <Text style={Styles.bottomBoldText}>{`Terms of Service`}</Text>
              <Text style={Styles.bottomText}>{` and `}</Text>
              <Text style={Styles.bottomBoldText}>{`Privacy Policy`}</Text>
            </Text>
          </View>

        </View>

      </View>
    </SafeAreaView>
  );
}

export default WelcomeScreen;