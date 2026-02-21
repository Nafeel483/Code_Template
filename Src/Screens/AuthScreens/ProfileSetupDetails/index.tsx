import React, { useState, useRef } from 'react';
import {
  StatusBar,
  View,
  Platform,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Styles from './Styles';
import Images from '../../../Styles/Images';
import { SafeAreaView } from 'react-native-safe-area-context';
import NameSetup from './NameSetup';
import DobSetup from './DobSetup';
import GenreSelection from './GenreSelection';
import OrientationSelection from './OrientationSelection';
import EthnicitySelection from './EthnicitySelection';
import InterestedGenre from './InterestedGenre';
import MoreUserInfo from './MoreUserInfo';
import AddEducation from './AddEducation';
import MartialStatus from './MartialStatus';
import SelectDatingType from './SelectDatingType';
import InterestTopics from './InterestTopics';
import AddProfilePicture from './AddProfilePicture';
import AddMorePictures from './AddMorePictures';
import AddLocation from './AddLocation';

const ProfileSetupDetails = (props: any) => {
  const { navigation } = props;

  const [currentTab, setCurrentTab] = useState(1)
  const [name, setName] = useState<any>("")
  const [dob, setDob] = useState<any>("")
  const [gender, setGender] = useState<any>("")
  const [sexualOrient, setSexualOrient] = useState<any>("")
  const [ethnicity, setEthnicity] = useState<any>("")
  const [meetInterest, setMeetInterest] = useState<any>("")
  const [userInfo, setUserInfo] = useState<any>(null)
  const [education, setEducation] = useState<any>("")
  const [isMartial, setIsMarried] = useState<any>("")
  const [datingType, setDatingType] = useState<any>("")
  const [interestTopics, setInterestTopics] = useState<any>([])
  const [profilePic, setProfilePic] = useState<any>(null)
  const [moreePic, setMorePic] = useState<any>([])
  const [userLocation, setUserLocation] = useState<any>(null)

  const goToNext = (tab: any) => {
    setCurrentTab(tab)
  }

  return (

    <SafeAreaView style={Styles.safeAreaContainer} edges={['left', 'right', 'top']}>
      <StatusBar barStyle={'dark-content'} />
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
        enableOnAndroid={true} extraHeight={80} extraScrollHeight={80}
        enableAutomaticScroll={(Platform.OS === 'ios')}
        contentContainerStyle={Styles.safeAreaContainer}>
        <View style={Styles.mainContainer}>

          {
            currentTab == 1 ? (
              <NameSetup navigation={navigation} step={currentTab} moveNext={goToNext} setUserName={(data: any) => { setName(data) }} />
            ) : currentTab == 2 ? (
              <DobSetup userFullname={name} step={currentTab} moveNext={goToNext} setUserDob={(data: any) => { setDob(data) }} />
            ) : currentTab == 3 ? (
              <GenreSelection step={currentTab} moveNext={goToNext} setUserGene={(data: any) => { setGender(data) }} />
            ) : currentTab == 4 ? (
              <OrientationSelection step={currentTab} moveNext={goToNext} setOrientation={(data: any) => { setSexualOrient(data) }} />
            ) : currentTab == 5 ? (
              <EthnicitySelection step={currentTab} moveNext={goToNext} setEthnicity={(data: any) => { setEthnicity(data) }} />
            ) : currentTab == 6 ? (
              <InterestedGenre step={currentTab} moveNext={goToNext} setInterest={(data: any) => { setMeetInterest(data) }} />
            ) : currentTab == 7 ? (
              <MoreUserInfo step={currentTab} moveNext={goToNext} setUserInfo={(data: any) => { setUserInfo(data) }} />
            ) : currentTab == 8 ? (
              <AddEducation step={currentTab} moveNext={goToNext} setEducation={(data: any) => { setEducation(data) }} />
            ) : currentTab == 9 ? (
              <MartialStatus step={currentTab} moveNext={goToNext} setIsMarried={(data: any) => { setIsMarried(data) }} />
            ) : currentTab == 10 ? (
              <SelectDatingType step={currentTab} moveNext={goToNext} datingType={(data: any) => { setDatingType(data) }} />
            ) : currentTab == 11 ? (
              <InterestTopics step={currentTab} moveNext={goToNext} setInterestTopics={(data: any) => { setInterestTopics(data) }} />
            ) : currentTab == 12 ? (
              <AddProfilePicture step={currentTab} moveNext={goToNext} setProfilePic={(data: any) => { setProfilePic(data) }} />
            ) : currentTab == 13 ? (
              <AddMorePictures step={currentTab} moveNext={goToNext} setMorePic={(data: any) => { setMorePic(data) }} />
            ) : (
              <AddLocation navigation={navigation} step={currentTab} moveNext={goToNext} setUserLocation={(data: any) => { setUserLocation(data) }} />
            )
          }


        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

export default ProfileSetupDetails;