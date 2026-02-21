// src/components/ActivityChoose.tsx

import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import Styles from './Styles';
import Colors from "../../Styles/Colors";
import Ionic from 'react-native-vector-icons/Ionicons';




const ActivityChoose = (props: any) => {
  const { data, selected, setSelectedItem } = props

  const chooseItem = (val: any) => {
    if (selected?.some((o1: any) => o1?.id == val?.id)) {
      let filterItem = selected?.filter((o1: any) => o1?.id !== val?.id)
      setSelectedItem(filterItem)
    } else {

      setSelectedItem(selected?.concat(val))
    }
  }

  return (
    <View style={Styles.container}>
      {data.map((item: any, index: any) => (
        <TouchableOpacity key={index}
          onPress={() => chooseItem(item)}
          style={[Styles.activityWrap, {
            backgroundColor: selected?.some((o1: any) => o1?.id == item?.id) ? Colors.Nero : Colors.IceBlue,
            borderColor: selected?.some((o1: any) => o1?.id == item?.id) ? Colors.Nero : Colors.IceBlue,
          }]}>
          <View style={Styles.activityInner}>

            <Text style={selected?.some((o1: any) => o1?.id == item?.id) ? Styles.activitySelTitle : Styles.activityTitle}>{item?.name}</Text>
            {
              selected?.some((o1: any) => o1?.id !== item?.id) && (
                <Ionic name={"add"} size={20} color={Colors.BlueGray} />
              )
            }
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default ActivityChoose;