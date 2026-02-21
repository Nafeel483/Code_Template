import React, { useState, useRef } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
  ImageBackground
} from 'react-native';
import Colors from '../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../Components/Header';
import Images from '../../../Styles/Images';


const Profile = (props: any) => {
  const { navigation } = props;

  return (
    <SafeAreaView style={Styles.safeAreaContainer} edges={['left', 'right', 'top']}>
      <StatusBar barStyle={'dark-content'} />
      <View style={Styles.mainContainer}>
        <View style={Styles.backgroundWrapper}>
          {/* Screen Header */}
          <Header navigation={navigation} currentScreen={"Home"} />

          <View style={Styles.cardMainContainer}>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={Styles.scrollContent}>

                {/* Profile Data */}
                <View style={Styles.contentContainer}>
                  <View style={Styles.contentLeftWrap}>
                    <Image source={Images.userPic1} style={Styles.profilePic} />

                    <View style={Styles.contentSeperate}>
                      <View style={Styles.userInfo}>
                        <Text style={Styles.userNameText}>{`Gwen Stacy,`}</Text>
                        <Text style={Styles.ageText}>{`24`}</Text>
                      </View>
                      <Text style={Styles.relationText}>{`A long-term relationship`}</Text>
                    </View>

                  </View>

                  <TouchableOpacity style={Styles.editWrapper}>
                    <Image source={Images.edit} style={Styles.editIcon} />
                    <Text style={Styles.editText}>{`Edit`}</Text>
                  </TouchableOpacity>
                </View>


                {/* Premium Card Data */}
                <ImageBackground source={Images.premiumCard} style={Styles.cardMainStyle}>
                  <View style={Styles.imageInnerWrap}>
                    <Text style={Styles.premiumTitle}>{`Do more with Premium`}</Text>
                    <Text style={Styles.unlockText}>{`Unlock multiple features.`}</Text>
                  </View>
                </ImageBackground>

              </View>
            </ScrollView>


          </View>

        </View>

      </View>
    </SafeAreaView>
  );
}

export default Profile;