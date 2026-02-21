import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import Styles from './Styles';
import Colors from "../../Styles/Colors";
import Ionic from 'react-native-vector-icons/Ionicons';
import Images from '../../Styles/Images';



const CommentList = (props: any) => {
  const { item, keyID } = props


  return (
    <TouchableOpacity key={keyID} style={Styles.container}>
      <Image source={item?.avatar} style={Styles.picIcon} />
      
      <View style={Styles.dataWrapper}>
        
        <View style={Styles.headWrapper}>
          <Text style={Styles.nameText}>{`${item?.name}`}</Text>
           <Text style={Styles.createdAt}>{`${item?.time}`}</Text>
        </View>
          <Text style={Styles.commentText}>{`${item?.message}`}</Text>
      </View>



    </TouchableOpacity>
  );
};

export default CommentList;