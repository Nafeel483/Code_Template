import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import Styles from './Styles';
import Colors from "../../Styles/Colors";
import Ionic from 'react-native-vector-icons/Ionicons';
import Images from '../../Styles/Images';
import LogoChat from "../../Assets/Icons/chatLogo.svg";


const Header = (props: any) => {
  const { navigation, currentScreen } = props

  return (
    <View style={Styles.mainContainer}>
      {
        currentScreen == "Home" ? (
          <View style={Styles.container}>
            <View style={Styles.leftWrapper}>
              <Image source={Images.logo} style={Styles.logoIcon} />
              <Text style={Styles.nameText}>{`Love Konnection`}</Text>
            </View>
            <View style={Styles.rightWrapper}>
              <TouchableOpacity style={Styles.notifyWrap}>
                <Image source={Images.notify} style={Styles.icon} />
              </TouchableOpacity>

              <TouchableOpacity style={Styles.addWrap}>
                <Ionic name={"add-circle"} size={26} color={Colors.Purple} />
              </TouchableOpacity>
            </View>
          </View>
        ) :
          currentScreen == "Chat" ? (
            <View style={Styles.container}>
              <LogoChat width={122} height={17} />

              <TouchableOpacity style={Styles.searchWrap}>
                <Ionic name={"search"} size={20} color={Colors.BlueGray} />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={Styles.container}>
              <Text style={Styles.profileText}>{`Profile`}</Text>

              <TouchableOpacity style={Styles.searchWrap}>
                <Ionic name={"settings-sharp"} size={20} color={Colors.BlueGray} />
              </TouchableOpacity>
            </View>
          )
      }
    </View>

  );
};

export default Header;