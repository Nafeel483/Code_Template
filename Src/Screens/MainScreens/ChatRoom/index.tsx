import React, { useState, useRef, useEffect } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
  TextInput,
  Platform,
  Alert
} from 'react-native';
import Colors from '../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderChatRoom from '../../../Components/HeaderChatRoom';
import ChatMessage from '../../../Components/ChatMessages';
import CHAT_ROOM_DATA from '../../../Datasets/ChatRoomData';
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Images from '../../../Styles/Images';
import { getStatusBarHeight } from 'react-native-status-bar-height';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import BlockUserPopup from '../../../Components/BlockUserPopup';
import UnmatchedPopup from '../../../Components/UnmatchedPopup';

const ChatRoom = (props: any) => {
  const { navigation, route } = props;
  const currendUser = route?.params?.dataItem;
  // let scrollView: any = useRef<any>();
  const scrollViewRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<any>("");
  const [isKeyboardVisible, setKeyboardVisible] = useState<any>(false);
  const [unMatchModel, setUnMatchModel] = useState<any>(false)
  const [blockModel, setBlockModel] = useState<any>(false)
  const statusBarHeight = getStatusBarHeight();
  const hasNotch = statusBarHeight > 24;


  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false); // or some other action
      },
    );
    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const handleSendMessage = () => {
    if (messages.trim()) { // Ensure message is not empty
      Alert.alert('Message Sent', messages);
      setMessages(''); // Clear the input after sending
    }
  };

  const chooseOption = (val: any) => {
    if (val == "Unmatch") {
      setUnMatchModel(true)
    } else if (val == "Report & Block") {
      setBlockModel(true)
    } else {
      
    }
  }

  const closeUnMatchPopp = () => {
    setUnMatchModel(false)
  }

  const confirmUnMatchPopp = () => {
    setUnMatchModel(false)
  }

  const closeBlockPopp = () => {
    setBlockModel(false)
  }

  const confirmBlockPopp = () => {
    setBlockModel(false)
  }


  return (
    <SafeAreaView style={Styles.safeAreaContainer} edges={['left', 'right', 'top']}>
      <StatusBar barStyle={'dark-content'} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? hp(0) : 0}>
        <View style={Styles.mainContainer}>
          {/* Screen Header */}
          <HeaderChatRoom navigation={navigation} currendUser={currendUser} chooseOption={chooseOption} />

          <View style={Styles.cardMainContainer}>

            <View style={Styles.mainDataContainer}>

              {/* Main Data Content */}
              <ScrollView
                ref={scrollViewRef}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ flexGrow: 1 }}
                onContentSizeChange={() =>
                  scrollViewRef.current?.scrollToEnd({ animated: true })
                }
                showsVerticalScrollIndicator={false}>
                <View style={Styles.scrollContent}>

                  <View style={Styles.contentContainer}>
                    {CHAT_ROOM_DATA?.length > 0 && CHAT_ROOM_DATA?.map((message, keyID) => (
                      <ChatMessage key={keyID} item={message} keyID={keyID} />
                    ))}
                  </View>
                </View>
              </ScrollView>


              <View style={[Styles.bottomContainer, {
                marginBottom: isKeyboardVisible == true ? hp(1) : Platform.OS == "android" ? hp(1) : hasNotch == true ? hp(4) : hp(3)
              }]}>
                <View style={Styles.messageWrapper}>
                  <TouchableOpacity>
                    <Image source={Images.gallery} style={Styles.iconStyle} />
                  </TouchableOpacity>
                  <TextInput style={Styles.messageInput}
                    value={messages}
                    placeholder={"Type a comment"}
                    placeholderTextColor={Colors.TealishBlue}
                    onChangeText={(value) => {
                      setMessages(value)
                    }}
                    onSubmitEditing={handleSendMessage} // This is the key prop
                    returnKeyType="send" />
                  <TouchableOpacity style={Styles.microfoneWrap}>
                    <Icon name="microphone" size={22} color={Colors.White} />
                  </TouchableOpacity>
                </View>


              </View>

            </View>
          </View>

        </View>
      </KeyboardAvoidingView>
      {
        unMatchModel == true && (
          <UnmatchedPopup open={unMatchModel} close={closeUnMatchPopp} confirm={confirmUnMatchPopp} />
        )
      }
      {
        blockModel == true && (
          <BlockUserPopup open={blockModel} close={closeBlockPopp} confirm={confirmBlockPopp} />
        )
      }

    </SafeAreaView>
  );
}

export default ChatRoom;