import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import Colors from "../../Styles/Colors";
import Styles from "./Styles";
import Modal from 'react-native-modal';


const AgeCountPopup = (props: any) => {
  const { open, close, age, confirm } = props;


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
          <Text style={Styles.titleText}>{`Your age is ${age}`}</Text>

          <Text style={Styles.descriptionText}>{`Make sure your age is correct as you cannot change it later.`}</Text>
        </View>


        <View style={Styles.mainWrapper}>
          <View style={Styles.buttonWrapper}>

            <TouchableOpacity onPress={() => { close() }} style={Styles.cancelButton}>
              <Text style={Styles.cancelText}>{`Cancel`}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { confirm() }} style={Styles.confirmButton}>
              <Text style={Styles.confirmText}>{`Confirm`}</Text>
            </TouchableOpacity>

          </View>

        </View>

      </View>
    </Modal>

  )
}

export default AgeCountPopup;