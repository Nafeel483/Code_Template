import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import Styles from './Styles';
import Colors from "../../Styles/Colors";
import Images from '../../Styles/Images';
import AvatarCluster from '../AvatarCluster';


const HomeSessionCard = (props: any) => {
  const { navigation, item, keyID, openRoom } = props


  return (
    <TouchableOpacity key={keyID} onPress={() => { openRoom(item) }}
      style={Styles.card}>
      <View style={Styles.cardContent}>
        <View style={Styles.textContainer}>
          <Text style={Styles.title}>{item?.title}</Text>
          <View style={Styles.speakerRow}>
            <Image source={Images.signal} style={Styles.signalIcon} />
            <Text style={Styles.speakerText}>{`${item?.speaker} speaking now`}</Text>
          </View>
        </View>
        <View>
          <AvatarCluster avatars={item?.avatars} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default HomeSessionCard;