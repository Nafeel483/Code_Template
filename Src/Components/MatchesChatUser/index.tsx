import React, { useEffect, useState } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import Styles from './Styles';
import Images from '../../Styles/Images';
import Colors from "../../Styles/Colors";


const DATA = [
  {
    id: 1,
    userPic: Images.user8,
    fullName: `Kaitlyn,`,
    age: `23`
  },
  {
    id: 2,
    userPic: Images.user1,
    fullName: `Devon`,
    age: `21`
  },
  {
    id: 3,
    userPic: Images.user5,
    fullName: `Hayrunisa`,
    age: `24`
  },
  {
    id: 4,
    userPic: Images.user2,
    fullName: `Kaitlyn`,
    age: `27`
  },
  {
    id: 5,
    userPic: Images.user6,
    fullName: `Arlene`,
    age: `30`
  },
  {
    id: 6,
    userPic: Images.user4,
    fullName: `McCoy`,
    age: `33`
  },
  {
    id: 7,
    userPic: Images.user11,
    fullName: `Hayrunisa`,
    age: `29`
  },
]

const MatchesChatUser = (props: any) => {
  const { navigation } = props

  return (
    <View style={Styles.listMainContainer}>
      <ScrollView showsHorizontalScrollIndicator={false} horizontal={true}>
        {
          DATA?.map((item, keyID) => (
            <TouchableOpacity key={keyID} style={Styles.listContainer}>
              <Image source={item?.userPic} style={Styles.listHeadPic} />

              <View style={Styles.infoWrap}>
                <Text style={Styles.nameText}>{item?.fullName}</Text>
                <Text style={Styles.ageText}>{item?.age}</Text>
              </View>
            </TouchableOpacity>
          ))
        }
      </ScrollView>
    </View>

  );
};

export default MatchesChatUser;