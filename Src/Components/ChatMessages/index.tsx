import React, { useEffect, useState } from 'react';
import styles from './Styles';
import {
  View,
  Text,
  Image
} from 'react-native';
import moment from 'moment';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';


const ChatMessage = ({ item, keyID }: any) => {
  const { message, my_message, createdAt, userPic, userFullname, messageImage } = item;
  const recieved = my_message == true ? false : true;

  return <View key={keyID} style={[recieved ? styles.receivedWrapper : styles.chatMessageWrapper, {
    marginTop: hp(1),
    marginBottom: hp(1),
  }]}>
    {
      recieved ? (
        <Text style={[styles.DateWrapper]}>{createdAt}</Text>
      ) : (
        <View style={styles.dateWrap}>
          <Text style={[styles.reDateWrapper]}>{createdAt}</Text>
        </View>
      )
    }
    <View style={recieved ? styles.receivedInnerWrapper : styles.chatMessageInner}>


      <View style={[recieved ? styles.chatMessageHeaderText : styles.chatMessageHeaderText1]}>
        <View style={recieved ? styles.innerWrapperReceived : styles.innerWrapper}>
          {
            messageImage != null && (
              <Image source={messageImage} style={styles.imageStyle} />
            )
          }
          <Text style={[styles.messageText]}>{message}</Text>

        </View>
      </View>


    </View>
  </View>
}
export default ChatMessage