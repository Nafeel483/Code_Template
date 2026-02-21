import React, { useState, useRef } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  Platform,
  SafeAreaView,
  TextInput
} from 'react-native';
import Colors from '../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Styles from './Styles';
import Images from '../../../Styles/Images';
import PhoneInput from 'react-native-phone-input';
import CountryPicker, {
  Country,
  CountryCode,
} from 'react-native-country-picker-modal';

export type Props = {
  navigation: any;
};

const Login = (props: any) => {
  const { navigation } = props;
  const phoneRef = useRef<PhoneInput>(null);

  const [countryCode, setCountryCode] = useState<CountryCode>('US');

  const [tab, setTab] = useState(1)
  const [email, setEmail] = useState("")

  const [phoneNumber, setPhoneNumber] = useState('');
  const [isValid, setIsValid] = useState<any>(false);
  const [withCountryModal, setWithCountryModal] = useState<boolean>(false);


  const handlePhoneChange = (phoneNo: any) => {
    setPhoneNumber(phoneNo);

    const valid = phoneRef.current?.isValidNumber();
    setIsValid(valid ?? false);
  };

  const handlePressFlag = () => {
    setWithCountryModal(true);
  };

  const onSelectCountry = (country: Country) => {
    setWithCountryModal(false);
    setCountryCode(country.cca2);
    phoneRef.current?.selectCountry(country.cca2.toLowerCase());
  };

  const onSubmit = () => {
    navigation.navigate("BottomTabView", {
      Screen: "HomeTab"
    })

  }

  return (

    <SafeAreaView style={Styles.safeAreaContainer}>
      <StatusBar barStyle={'dark-content'} />
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
        enableOnAndroid={true} extraHeight={80} extraScrollHeight={80}
        enableAutomaticScroll={(Platform.OS === 'ios')}
        contentContainerStyle={Styles.safeAreaContainer}>
        <View style={Styles.mainContainer}>
          <View style={Styles.backgroundWrapper}>

            <View style={Styles.headContainer}>
              <View style={Styles.logoWrapper}>
                <Image source={Images.logo} style={Styles.logoIcon} />
              </View>

              <View style={Styles.appNameWrap}>
                <Text style={Styles.nameText}>{`Love Konnection`}</Text>
              </View>
            </View>

            <View style={Styles.centerContainer}>
              {/* Log in or sign up */}
         
              <View style={Styles.tabContainer}>
                <TouchableOpacity onPress={() => { setTab(1) }}
                  style={tab == 1 ? Styles.tabButtonSelect : Styles.tabButton}>
                  <Text style={tab == 1 ? Styles.tabTitleSelect : Styles.tabTitle}>{`Login with Email`}</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => { setTab(2) }}
                  style={tab == 2 ? Styles.tabButtonSelect : Styles.tabButton}>
                  <Text style={tab == 2 ? Styles.tabTitleSelect : Styles.tabTitle}>{`Login with Phone`}</Text>
                </TouchableOpacity>
              </View>


              {
                tab == 2 ? (
                  <View style={Styles.loginEmailWrap}>

                    <View style={Styles.phoneContainer}>
                      <PhoneInput ref={phoneRef}

                        autoFormat={true}
                        initialValue={phoneNumber}
                        initialCountry={countryCode.toLowerCase()}
                        onChangePhoneNumber={handlePhoneChange}
                        onPressFlag={handlePressFlag}
                        offset={0}

                        style={Styles.phoneWrapper}
                        flagStyle={Styles.inputFlag}
                        textStyle={Styles.phoneTextInput}
                        textProps={{
                          placeholder: 'Phone Number',
                          placeholderTextColor: Colors.SlateBlue
                        }}
                      />
                    </View>

                    <CountryPicker
                      countryCode={countryCode}
                      visible={withCountryModal}
                      onSelect={onSelectCountry}
                      onClose={() => setWithCountryModal(false)}
                      withFilter={true}
                      /* disable its own flag button to avoid duplicate flag */
                      withFlagButton={false}
                      withFlag={true}
                      withCallingCode={true}
                      withCountryNameButton={false}
                    />
                  </View>
                ) : (
                  <View style={Styles.loginEmailWrap}>

                    <View style={Styles.wrapper}>
                      <TextInput style={Styles.textInput}
                        value={email}
                        placeholder={'Enter your Email'}
                        autoCapitalize={"none"}
                        placeholderTextColor={Colors.SlateBlue}
                        onChangeText={(value) => {
                          setEmail(value)
                        }} />
                    </View>
                  </View>
                )}
            </View>

            <View style={Styles.bottomContainer}>
              <View style={Styles.bottomWrapper}>
                <TouchableOpacity onPress={() => { navigation.goBack() }} style={Styles.backButton}>
                  <Ionic name={"arrow-back"} size={20} color={Colors.BlueGray} />
                </TouchableOpacity>

                {/* Button Login */}
                <TouchableOpacity onPress={() => { onSubmit() }}
                style={Styles.loginButton}>
                  <Text style={Styles.buttonTitle}>{`Login`}</Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

export default Login;
