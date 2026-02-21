import React, { useState, useRef } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Colors from '../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../../Components/Header';
import Images from '../../../Styles/Images';
import MatchesChatUser from '../../../Components/MatchesChatUser';
import ConversationList from '../../../Components/ConversationList';
import CONVERSATION_DATA from '../../../Datasets/ChatConversationData';

const Chat = (props: any) => {
  const { navigation } = props;

  return (
    <SafeAreaView style={Styles.safeAreaContainer} edges={['left', 'right', 'top']}>
      <StatusBar barStyle={'dark-content'} />
      <View style={Styles.mainContainer}>
        <View style={Styles.backgroundWrapper}>
          {/* Screen Header */}
          <Header navigation={navigation} currentScreen={"Chat"} />

          <View style={Styles.cardMainContainer}>
            {/* Main Data Content */}

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={Styles.scrollContent}>

                {/* Your Matches */}
                <View style={Styles.listContainer}>
                  <Text style={Styles.contentTitle}>{`Your Matches`}</Text>
                </View>

                <MatchesChatUser navigation={navigation} />

                <View style={Styles.line} />

                {/* Messages Conversation Data */}
                <View style={Styles.listContainer}>
                  <Text style={Styles.contentTitle}>{`Messages`}</Text>
                </View>
                {
                  CONVERSATION_DATA?.map((item, keyID) => (<ConversationList key={keyID} navigation={navigation} item={item} keyID={keyID} />))
                }

              </View>
            </ScrollView>


          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

export default Chat;