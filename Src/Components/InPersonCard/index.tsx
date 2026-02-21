import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import Styles from './Styles';
import Colors from "../../Styles/Colors";
import Images from '../../Styles/Images';
import Ionic from 'react-native-vector-icons/Ionicons';


const InPersonCard = (props: any) => {
  const { navigation, item, keyID, openEventInfo } = props


  const maxVisible = 5;
  const visibleAvatars = item?.avatars.slice(0, maxVisible);
  const extraCount = item?.avatars.length - maxVisible;

  return (
    <TouchableOpacity key={keyID} onPress={() => { openEventInfo(item) }}
      style={Styles.card}>
      <View style={Styles.cardContent}>

        <View style={Styles.leftContainer}>
          <Text style={Styles.title}>{item?.title}</Text>

          <View style={Styles.dateEventContainer}>
            <View style={Styles.speakerRow}>
              <Image source={Images.calendar} style={Styles.calendarIcon} />
              <Text style={Styles.speakerText}>{`${item?.dateAt}`}</Text>
            </View>

            <Ionic name={"ellipse"} size={4} style={Styles.dotIcon} />

            <View style={Styles.speakerRow}>
              <Image source={Images.pin} style={Styles.pinIcon} />
              <Text style={Styles.speakerText}>{`${item?.milesAway}`}</Text>
            </View>
          </View>

          <View style={Styles.avatarContainer}>
            {visibleAvatars.map((avatar: any, index: any) => {
              const isLast = index === maxVisible - 1 && extraCount > 0;

              return isLast ? (
                <View key={index} style={[Styles.avatar, Styles.extraCircle]}>
                  <Text style={Styles.moreText}>+{extraCount}</Text>
                </View>
              ) : (
                <Image key={index} source={avatar.icon} style={Styles.avatar} />
              );
            })}
          </View>

        </View>

        <View>
          <TouchableOpacity>
            <Ionic name={"ellipsis-horizontal"} size={22} color={Colors.RockBlue} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default InPersonCard;