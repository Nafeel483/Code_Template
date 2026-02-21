import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList
} from 'react-native';
import Colors from "../../Styles/Colors";
import Styles from "./Styles";
import Modal from 'react-native-modal';
import Ionic from 'react-native-vector-icons/Ionicons';
import Images from '../../Styles/Images';
import UserCard from '../UserCard';
import Icon from "react-native-vector-icons/MaterialCommunityIcons";


const OnlineRoomPopup = (props: any) => {
  const { open, close, roomData, joinRequest, joinOption, openChat } = props;

  return (

    <Modal
      avoidKeyboard={true}
      isVisible={open}
      onBackdropPress={() => close()}
      backdropColor={"rgba(0, 0, 0, 0.7)"}
      style={Styles.modalMainContainer}>
      <View style={Styles.modalContainer}>

        <View style={Styles.headerWrapper}>
          <TouchableOpacity onPress={() => { close() }}>
            <Ionic name={"chevron-down-circle"} size={30} color={Colors.LavenderGray} />
          </TouchableOpacity>

          <Text style={Styles.leaveText}>{`✌️Leave quietly`}</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={Styles.scrollContent}>

            {/* Room Card Data */}
            <View style={Styles.card}>
              <View style={Styles.cardContent}>
                <View style={Styles.textContainer}>
                  <Text style={Styles.title}>{roomData?.title}</Text>
                  <View style={Styles.speakerRow}>
                    <Image source={Images.signal} style={Styles.signalIcon} />
                    <Text style={Styles.speakerText}>{`${roomData?.speaker} speaking now`}</Text>
                  </View>
                </View>

                <TouchableOpacity style={Styles.shareWrap}>
                  <Ionic name={"share-social"} size={18} color={Colors.RegentGrey} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Members List */}
            <View style={Styles.mainWrapper}>

              <FlatList
                data={roomData?.adminRoom}
                keyExtractor={(item) => item.id?.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={Styles.listContainer}
                renderItem={({ item }) => (
                  <UserCard
                    role={item.role}
                    name={item.name}
                    age={item.age}
                    location={item.location}
                    profileImage={item.profileImage}
                    borderColor={item.borderColor}
                    starColor={item.starColor}
                  />
                )} />

              <View style={Styles.line} />
              {/* Participants */}
              <View style={Styles.listWrapper}>
                <Text style={Styles.listTitle}>{`Participants`}</Text>
              </View>

              <FlatList
                data={roomData?.participantsData}
                keyExtractor={(item) => item.id?.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={Styles.listContainer}
                renderItem={({ item }) => (
                  <UserCard
                    role={item.role}
                    name={item.name}
                    age={item.age}
                    location={item.location}
                    profileImage={item.profileImage}
                    borderColor={item.borderColor}
                    starColor={item.starColor}
                  />
                )} />

              <View style={Styles.line} />
              {/* Audience */}
              <View style={Styles.listWrapper}>
                <Text style={Styles.listTitle}>{`Audience`}</Text>
              </View>

              <FlatList
                data={roomData?.audienceData}
                keyExtractor={(item) => item.id?.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={Styles.listContainer}
                renderItem={({ item }) => (
                  <UserCard
                    role={item.role}
                    name={item.name}
                    age={item.age}
                    location={item.location}
                    profileImage={item.profileImage}
                    borderColor={item.borderColor}
                    starColor={item.starColor}
                  />
                )} />

            </View>

          </View>
        </ScrollView>

        <View style={Styles.bottomContainer}>
          <View style={Styles.bottomWrapper}>

            <View style={Styles.leftWrapper}>
              <TouchableOpacity onPress={() => { openChat() }} style={Styles.chatButton}>
                <Ionic name={"chatbubble-ellipses"} size={23} style={Styles.chatIcon} />
                <Text style={Styles.chatText}>{`12`}</Text>
              </TouchableOpacity>
              {
                joinOption != null && (
                  <TouchableOpacity style={Styles.handIconWrap}>
                    <Image source={Images.hand} style={Styles.icon} />
                  </TouchableOpacity>
                )
              }
            </View>

            {
              joinOption == null ? (
                <View style={Styles.rightWrapper}>
                  <Text style={Styles.askJoinText}>{`Ask to join`}</Text>

                  <TouchableOpacity onPress={() => { joinRequest() }} style={Styles.addWrap}>
                    <Ionic name={"add"} size={23} color={Colors.White} />
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={Styles.rightWrapper}>
                  <TouchableOpacity style={Styles.addWrap}>
                    <Icon name="microphone" size={24} color={Colors.White} />
                  </TouchableOpacity>
                </View>
              )
            }

          </View>


        </View>

      </View>
    </Modal>

  )
}

export default OnlineRoomPopup;