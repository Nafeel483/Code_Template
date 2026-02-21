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
import Images from '../../../../Styles/Images';
import Ionic from 'react-native-vector-icons/Ionicons';

export type Props = {
  navigation: any;
};

const SetupSuccess = (props: any) => {
  const { navigation } = props;

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("WelcomeScreen")
    }, 3000);
    return () => clearTimeout(timer);
  }, []);


  return (
    <ImageBackground source={Images.succesBackground} style={Styles.screenContainer}>
      <SafeAreaView style={Styles.mainContainer}>
        <StatusBar barStyle={"light-content"} />
        <View style={Styles.mainContainer}>

          <View style={Styles.logoWrapper}>
            <Ionic name={'checkmark'} size={30} style={Styles.tickIcon} />
          </View>

          <View style={Styles.appNameWrap}>
            <Text style={Styles.nameText}>{`Account Created`}</Text>
          </View>

        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

export default SetupSuccess;