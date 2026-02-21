import React, { useEffect } from 'react';
import {
  View,
  Text,
  StatusBar,
  SafeAreaView,
  Image,
  ImageBackground
} from 'react-native';
import Styles from './Styles';
import Images from '../../Styles/Images';

export type Props = {
  navigation: any;
};

const Splash = (props: any) => {
  const { navigation } = props;

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("WelcomeScreen")
    }, 3000);
    return () => clearTimeout(timer);
  }, []);


  return (
    <ImageBackground source={Images.splashBackground} style={Styles.screenContainer}>
      <SafeAreaView style={Styles.mainContainer}>
        <StatusBar barStyle={"light-content"} />
        <View style={Styles.mainContainer}>

          <View style={Styles.logoWrapper}>
            <Image source={Images.logo} style={Styles.logoIcon} />
          </View>

          <View style={Styles.appNameWrap}>
            <Text style={Styles.nameText}>{`Love Konnection`}</Text>
          </View>

        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

export default Splash;