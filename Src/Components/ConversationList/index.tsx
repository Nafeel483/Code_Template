import React, { useEffect } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
} from 'react-native';
import Styles from './Styles';

const ConversationList = (props: any) => {
  const { navigation, item, keyID } = props;


  const getInitials = () => {
    const firstInitial = item?.fullName?.[0]?.toUpperCase() || '';
    const lastInitial = item?.fullName?.[1]?.toUpperCase() || '';
    return `${firstInitial}${lastInitial}`;
  };

  return (
    <View key={keyID} style={Styles.mainContainer}>
      <TouchableOpacity onPress={() => { navigation.navigate('ChatRoom', { dataItem: item }) }}
        style={Styles.mainWrapper}>
        <View style={Styles.leftWraper}>
          <View style={Styles.avatarWrap}>
            {
              item?.profileImage ? (
                <Image source={item?.profileImage} style={Styles.avatarImage} />
              ) : (
                <View style={Styles.avatar}>
                  <Text style={Styles.avatarText}>{getInitials()}</Text>
                </View>
              )
            }
          </View>

          <View style={Styles.seperateWrapper}>
            <Text style={Styles.userNameText}>{`${item?.fullName}`}</Text>
            <Text style={Styles.messageText}>{item?.message}</Text>
          </View>
        </View>

        <View>
          <Text style={Styles.timeText}>{item?.lastMessage}</Text>
          {
            (item?.unread !== 0) && (
              <View style={Styles.unreadWrap}>
                <Text style={Styles.unreadCount}>{item?.unread}</Text>
              </View>
            )
          }
        </View>

      </TouchableOpacity>
    </View>
  );
}

export default ConversationList;