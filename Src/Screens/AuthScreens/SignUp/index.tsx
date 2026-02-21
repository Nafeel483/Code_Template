import React, { useState, useRef } from 'react';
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
import PhoneInput from 'react-native-phone-input';
import CountryPicker, {
  Country,
  CountryCode,
} from 'react-native-country-picker-modal';
import { SafeAreaView } from 'react-native-safe-area-context';
import SegmentedProgressBar from '../../../Components/ProgressBar';

export type Props = {
  navigation: any;
};

const SignUp = (props: any) => {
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

  const submit = () => {
    navigation.navigate("Verification")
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

                  <View style={Styles.tabContainer}>
                    <TouchableOpacity onPress={() => { setTab(1) }}
                      style={tab == 1 ? Styles.tabButtonSelect : Styles.tabButton}>
                      <Text style={tab == 1 ? Styles.tabTitleSelect : Styles.tabTitle}>{`Register with Email`}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => { setTab(2) }}
                      style={tab == 2 ? Styles.tabButtonSelect : Styles.tabButton}>
                      <Text style={tab == 2 ? Styles.tabTitleSelect : Styles.tabTitle}>{`Register with Phone`}</Text>
                    </TouchableOpacity>
                  </View>

                  {
                    tab == 1 ? (
                      <View style={Styles.dataContainer}>
                        <Text style={Styles.headerText}>{`Enter your email address ✉️ `}</Text>

                        <View style={Styles.descriptionWrap}>
                          <Text style={Styles.descriptionText}>{`We will send you a text with a verification code to your email.`}</Text>
                        </View>
                      </View>
                    ) : (
                      <View style={Styles.dataContainer}>
                        <Text style={Styles.headerText}>{`Enter your Phone number `}</Text>

                        <View style={Styles.descriptionWrap}>
                          <Text style={Styles.descriptionText}>{`We will send you a text with a verification code.`}</Text>
                        </View>
                      </View>
                    )
                  }

                  {
                    tab == 1 ? (
                      <View style={Styles.loginEmailWrap}>
                        {/* Email Input */}
                        <View style={Styles.wrapper}>
                          <Ionic name="mail-outline" size={20} style={Styles.inputIcon} />
                          <TextInput style={Styles.textInput}
                            value={email}
                            placeholder={'abc@email.com'}
                            autoCapitalize={"none"}
                            placeholderTextColor={Colors.SlateBlue}
                            onChangeText={(value) => {
                              setEmail(value)
                            }} />
                        </View>
                      </View>
                    ) : (
                      <View style={Styles.loginEmailWrap}>
                        {/* Phone Input */}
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
                    )
                  }


                </View>


                <View style={Styles.bottomContainer}>
                  <View style={Styles.bottomWrapper}>

                    <TouchableOpacity onPress={() => { navigation.goBack() }} style={Styles.backButton}>
                      <Ionic name={"arrow-back"} size={20} color={Colors.BlueGray} />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => { submit() }}
                      style={Styles.nextButton}>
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

export default SignUp;
