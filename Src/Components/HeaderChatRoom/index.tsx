import React, { useState, useRef } from 'react';
import { View, TouchableOpacity, Image, Text } from 'react-native';
import Styles from './Styles';
import Colors from "../../Styles/Colors";
import Ionic from 'react-native-vector-icons/Ionicons';
import BackIcon from "../../Assets/Icons/arrowBack.svg";
import Popover from 'react-native-popover-view';
import Images from '../../Styles/Images';




const HeaderChatRoom = (props: any) => {
  const { navigation, currendUser, chooseOption } = props
  const touchableRef = useRef<any>(null);

  const [showPopover, setShowPopover] = useState(false);
  const [option, setOption] = useState<any>("")

  const Popup_Data = [
    {
      name: `Unmatch`,
      icon: Images.brokeHeart
    },
    {
      name: `Report & Block`,
      icon: Images.block
    },
    {
      name: `Profile`,
      icon: currendUser?.profileImage
    },
  ]

  const getInitials = () => {
    const firstInitial = currendUser?.firstName?.[0]?.toUpperCase() || '';
    const lastInitial = currendUser?.lastName?.[0]?.toUpperCase() || '';
    return `${firstInitial}${lastInitial}`;
  };

  const selectPopItem = (val: any) => {
    setOption(val)
    chooseOption(val)
    setShowPopover(false)
  }


  return (
    <View style={[Styles.container]}>
      <View style={[Styles.headerContainer]}>
        <View style={Styles.headerWrapper}>
          <TouchableOpacity onPress={() => { navigation.goBack() }} style={Styles.backWraper}>
            <BackIcon width={24} height={24} />
          </TouchableOpacity>
          <View style={Styles.contentWrap}>
            {
              currendUser?.profileImage ? (
                <Image source={currendUser?.profileImage} style={Styles.avatarImage} />
              ) : (
                <View style={Styles.avatar}>
                  <Text style={Styles.avatarText}>{getInitials()}</Text>
                </View>
              )
            }
            <View style={Styles.userInfo}>
              <View style={Styles.rightHeadLeft}>
                <Text style={Styles.userNameText}>{currendUser?.fullName}</Text>
                <Text style={Styles.ageText}>{currendUser?.age}</Text>
              </View>
              <Text style={Styles.relationText}>{currendUser?.interestRelation}</Text>
            </View>
          </View>
        </View>

        <View style={Styles.rightWrapper}>
          <TouchableOpacity onPress={() => { navigation.navigate('InCall', { dataItem: currendUser }) }}
            style={Styles.notifyWrap}>
            <Ionic name={"call"} size={20} color={Colors.BlueGray} />
          </TouchableOpacity>

          <TouchableOpacity ref={touchableRef} onPress={() => setShowPopover(true)}
            style={Styles.addWrap}>
            <Ionic name={"ellipsis-horizontal"} size={20} color={Colors.BlueGray} />
          </TouchableOpacity>
        </View>

      </View>
      {
        showPopover == true && (
          <Popover
            from={touchableRef}
            isVisible={showPopover}
            onRequestClose={() => setShowPopover(false)}
            arrowSize={{ width: 0, height: 0 }}
            backgroundStyle={{ opacity: 0 }}
            popoverStyle={Styles.popoverAIContent}>
            <View style={Styles.popoveContent}>
              <View style={Styles.dataInner}>

                {
                  Popup_Data?.map((item, keyID) => (
                    <View key={keyID} style={[Styles.popoverInner]}>
                      <TouchableOpacity key={keyID} onPress={() => selectPopItem(item?.name)}
                        style={Styles.popoverSelect}>
                        <Image source={item?.icon} style={Styles.iconStyle} />
                        <Text style={[Styles.popoverAiText]}>{item?.name}</Text>
                      </TouchableOpacity>
                    </View>
                  ))
                }
              </View>
            </View>
          </Popover>
        )
      }
    </View>
  );
};

export default HeaderChatRoom;