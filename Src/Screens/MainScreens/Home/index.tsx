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
import HomeSessionCard from '../../../Components/HomeSessionCard';
import InPersonCard from '../../../Components/InPersonCard';
import HomeData from '../../../Datasets/HomeData';
import OnlineRoomPopup from '../../../Components/OnlineRoomPopup';
import JoinListPopup from '../../../Components/JoinListPopup';
import ChatPopup from '../../../Components/ChatPopup';
import EventInfoPopup from '../../../Components/EventInfoPopup';

const Home = (props: any) => {
  const { navigation } = props;
  const [currTab, setCurrTab] = useState<any>(1)
  const [onlineRoom, setOnlineRoom] = useState<any>(false)
  const [roomData, setRoomData] = useState<any>(null)
  const [joinModel, setJoinModel] = useState<any>(false)
  const [joinOption, setJoinOption] = useState<any>(null)
  const [chatModel, setChatModel] = useState<any>(false)

  const [eventModel, setEventModel] = useState<any>(false)
  const [eventData, setEventData] = useState<any>(null)


  const openRoom = (data: any) => {
    setRoomData(data)
    setOnlineRoom(true)
  }

  const closeOnlineRoom = () => {
    setOnlineRoom(false)
    setRoomData(null)
  }

  const joinRequest = () => {
    setOnlineRoom(false)
    setJoinModel(true)
  }

  const closeJoinPopup = () => {
    setJoinModel(false)
    setOnlineRoom(true)
  }

  const selectJoinOption = (val: any) => {
    setJoinOption(val)
    setJoinModel(false)
    setOnlineRoom(true)
  }

  const openChatPopup = () => {
    setOnlineRoom(false)
    setChatModel(true)
  }
  const closeChatPopup = () => {
    setChatModel(false)
    setOnlineRoom(true)
  }

  const openEventInfo = (data: any) => {
    setEventData(data)
    setEventModel(true)
  }
  const closeEventInfo = () => {
    setEventModel(false)
  }

  return (
    <SafeAreaView style={Styles.safeAreaContainer} edges={['left', 'right', 'top']}>
      <StatusBar barStyle={'dark-content'} />
      <View style={Styles.mainContainer}>
        <View style={Styles.backgroundWrapper}>
          {/* Screen Header */}
          <Header navigation={navigation} currentScreen={"Home"} />

          <View style={Styles.cardMainContainer}>
            {/* Tabs Content */}
            <View style={Styles.contentContainer}>

              <View style={Styles.leftWrapper}>
                <TouchableOpacity onPress={() => { setCurrTab(1) }} style={currTab == 1 ? Styles.tabActiveWrap : Styles.tabInActiveWrap}>
                  <Text style={currTab == 1 ? Styles.activeText : Styles.inActiveText}>{`Online`}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { setCurrTab(2) }} style={currTab == 2 ? Styles.tabActiveWrap : Styles.tabInActiveWrap}>
                  <Text style={currTab == 2 ? Styles.activeText : Styles.inActiveText}>{`In-Person`}</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={() => { navigation.navigate("FilterScreen") }}
                style={Styles.filterWrap}>
                <Ionic name={"options-outline"} size={17} color={Colors.BlueGray} />
                <Text style={Styles.filterText}>{`Filter`}</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={Styles.listMainContent}>
                {
                  currTab == 1 ? (
                    HomeData?.onlineRoomData?.map((item: any, index: any) => (
                      <HomeSessionCard key={index} navigation={navigation} item={item} keyID={index} openRoom={openRoom} />
                    ))
                  ) : (
                    HomeData?.listPersonData?.map((item: any, keyID: any) => (
                      <InPersonCard key={keyID} navigation={navigation} item={item} keyID={keyID} openEventInfo={openEventInfo} />
                    ))
                  )
                }
              </View>
            </ScrollView>

          </View>
        </View>

        {
          onlineRoom == true && (
            <OnlineRoomPopup open={onlineRoom} close={closeOnlineRoom} roomData={roomData}
              joinRequest={joinRequest} joinOption={joinOption} openChat={openChatPopup} />
          )
        }
        {
          joinModel == true && (
            <JoinListPopup open={joinModel} close={closeJoinPopup} confirm={selectJoinOption} />
          )
        }
        {
          chatModel == true && (
            <ChatPopup open={chatModel} close={closeChatPopup} />
          )
        }
        {
          eventModel == true && (
            <EventInfoPopup open={eventModel} close={closeEventInfo} eventData={eventData} />
          )
        }

      </View>
    </SafeAreaView>
  );
}

export default Home;