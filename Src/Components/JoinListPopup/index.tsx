import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image
} from 'react-native';
import Colors from "../../Styles/Colors";
import Styles from "./Styles";
import Modal from 'react-native-modal';
import Ionic from 'react-native-vector-icons/Ionicons';
import Button from '../Button';
import Images from '../../Styles/Images';


const JoinListPopup = (props: any) => {
  const { open, close, confirm } = props;

  const [option, setOption] = useState<any>(null)

  const JOIN_DATA = [
    {
      id: "1",
      icon: Images.ballon,
      name: `Participant`,
      description: `You're open to connections and may be someone's perfect match.`
    },
    {
      id: "2",
      icon: Images.star,
      name: `Catch of the Day (COD)`,
      description: `You're the spotlight! Looking to find that special someone today.`
    },
    {
      id: "3",
      icon: Images.headPhone,
      name: `Audience`,
      description: `Just listening in and enjoying the vibes — no pressure to match.`
    },
  ]


  const selectOption = (data: any) => {
    if (option?.id == data?.id) {
      setOption(null)
    } else {
      setOption(data)
    }
  }

  const onSubmit = () => {
    if (option == null) {
      
    } else {
      confirm(option)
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

        <View style={Styles.headerWrapper}>
          <Text style={Styles.titleText}>{`Join as:`}</Text>

          <TouchableOpacity onPress={() => { close() }}>
            <Ionic name={"close"} size={28} color={Colors.JetBlack} />
          </TouchableOpacity>
        </View>


        <View style={Styles.mainWrapper}>

          {/* Participant */}
          {
            JOIN_DATA?.map((item, keyID) => (
              <TouchableOpacity key={keyID} onPress={() => { selectOption(item) }}
                style={[Styles.listContainer, { borderColor: option?.id == item?.id ? Colors.Purple : Colors.PastelBlue, }]}>
                {
                  option?.id == item?.id && (
                    <View style={Styles.checkIcon}>
                      <Ionic name="checkmark-circle" size={20} color={Colors.Purple} />
                    </View>
                  )
                }
                <View style={Styles.listWrapper}>
                  <View style={Styles.listHeader}>
                    <Image source={item?.icon} style={Styles.icon} />
                    <Text style={Styles.listText}>{item?.name}</Text>
                  </View>

                  <Text style={Styles.listDescription}>{item?.description}</Text>
                </View>
              </TouchableOpacity>
            ))
          }

          <Button nextScreen={() => { onSubmit() }} buttonName={"Ok"} buttonStyle={Styles.okButton} titleStyle={Styles.okText} />
        </View>


      </View>
    </Modal>

  )
}

export default JoinListPopup;