import React, { useState, useRef } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import Colors from '../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import Images from '../../../Styles/Images';


const Explore = (props: any) => {
  const { navigation } = props;

  return (
    <SafeAreaView style={Styles.safeAreaContainer}>
      <StatusBar barStyle={"light-content"} />
      <View style={Styles.mainContainer}>


      </View>
    </SafeAreaView>
  );
}

export default Explore;