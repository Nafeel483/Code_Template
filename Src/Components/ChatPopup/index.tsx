import React, { useState } from 'react';
import {
  View,
  Image,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  ScrollView
} from 'react-native';
import Styles from "./Styles";
import Modal from 'react-native-modal';
import Ionic from 'react-native-vector-icons/Ionicons';
import Colors from "../../Styles/Colors";
import Images from '../../Styles/Images';
import CommentList from '../CommentList';

const chatMessages = [
  {
    id: '1',
    name: 'Juliet',
    time: '2 min',
    message: 'Let’s be real and introduce yourself',
    avatar: Images.user3
  },
  {
    id: '2',
    name: 'Markus',
    time: '2 min',
    message: 'Yeah!',
    avatar: Images.user4
  },
];

const QUESTIONS_DATA = [
  {
    id: "1",
    question: `How would your friends/family describe you?`,
  },
  {
    id: "2",
    question: `What do you like to do for fun?`,
  },
  {
    id: "3",
    question: `Where do you see yourself in 5 years?`,
  },
  {
    id: "4",
    question: `How do you handle arguments?`,
  },
  {
    id: "5",
    question: `How would you help me unwind after a tough day?`,
  },
]

const ChatPopup = (props: any) => {
  const { open, close } = props;
  const [message, setMessage] = useState<any>('')
  const [showInfo, setShowInfo] = useState<any>(false)

  const [option, setOption] = useState<any>(null)


  const selectOption = (data: any) => {
    if (option?.id == data?.id) {
      setOption(null)
      setMessage('')
    } else {
      setOption(data)
      setMessage(data?.question)
    }
  }

  return (

    <Modal
      // avoidKeyboard={true}
      isVisible={open}
      onBackdropPress={() => close()}
      swipeDirection="down"
      onSwipeComplete={() => close()}
      backdropColor={"rgba(0, 0, 0, 0.7)"}
      style={Styles.modalMainContainer}>
      <View style={Styles.modalContainer}>

        <View style={Styles.line}/>

        <View style={Styles.headerWrapper}>
          <TouchableOpacity onPress={() => { close() }}>
            <Ionic name={"chevron-down-circle"} size={30} color={Colors.LavenderGray} />
          </TouchableOpacity>

          <Text style={Styles.title}>{`Chat`}</Text>

          <TouchableOpacity onPress={() => { close() }}>
            <Text style={Styles.leaveText}>{`Leave`}</Text>
          </TouchableOpacity>
        </View>


        <FlatList
          data={chatMessages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={Styles.mainWrapper}
          renderItem={({ item, index }) => (
            <CommentList key={index} item={item} keyID={index} />
          )}
        />

        <View style={Styles.bottomContainer}>

          {/* Ice Breaker Questions for COD */}
          {
            showInfo == true && (
              <View style={Styles.questionContainer}>
                <Text style={Styles.questionHead}>{`“Ice Breaker Questions for COD”`}</Text>
              </View>
            )
          }

          {
            showInfo == true && QUESTIONS_DATA?.map((item, keyID) => (
              <TouchableOpacity key={keyID} onPress={() => { selectOption(item) }}
                style={[Styles.listContainer, {
                  backgroundColor: option?.id == item?.id ? Colors.White : Colors.IceBlue,
                  borderColor: option?.id == item?.id ? Colors.RichBlack : Colors.IceBlue,
                }]}>
                {
                  option?.id == item?.id && (
                    <View style={Styles.checkIcon}>
                      <Ionic name="checkmark-circle" size={20} color={Colors.RichBlack} />
                    </View>
                  )
                }
                <View style={Styles.listWrapper}>
                  <Text style={Styles.listText}>{item?.question}</Text>
                </View>
              </TouchableOpacity>
            ))
          }

          {/* Suggest Content */}
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            style={Styles.suggestContainer}>

            <TouchableOpacity style={Styles.suggestWrap}>
              <Text style={Styles.suggestText}>{`Hello there 👋`}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={Styles.suggestWrap}>
              <Text style={Styles.suggestText}>{`Wassup!`}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={Styles.suggestWrap}>
              <Text style={Styles.suggestText}>{`Excited to connect`}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={Styles.suggestWrap}>
              <Text style={Styles.suggestText}>{`Truth or Dare`}</Text>
            </TouchableOpacity>
          </ScrollView>


          <View style={Styles.bottomWrapper}>
            {/* Type Comment Data */}
            <View style={Styles.wrapper}>
              <TextInput style={Styles.textInput}
                value={message}
                placeholder={'Type a comment'}
                autoCapitalize={"none"}
                placeholderTextColor={Colors.TealishBlue}
                onChangeText={(value) => {
                  setMessage(value)
                }} />
              <View style={Styles.inputRight}>
                <TouchableOpacity onPress={() => { setShowInfo(!showInfo) }}>
                  <Image source={Images.info} style={Styles.infoStyle} />
                </TouchableOpacity>
                <TouchableOpacity>
                  <Image source={Images.send} style={Styles.sendIcon} />
                </TouchableOpacity>
              </View>

            </View>

          </View>
        </View>


      </View>
    </Modal>

  )
}

export default ChatPopup;