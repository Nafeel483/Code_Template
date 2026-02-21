import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';
import Colors from "../../Styles/Colors";
import Styles from "./Styles";
import Modal from 'react-native-modal';
import Images from '../../Styles/Images';


const UnmatchedPopup = (props: any) => {
  const { open, close, confirm } = props;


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
          <Image source={Images.unmatch} style={Styles.modelIcon} />
          <Text style={Styles.titleText}>{`Are you sure you want to unmatch with this person?`}</Text>

        </View>


        <View style={Styles.mainWrapper}>
          <View style={Styles.buttonWrapper}>

            <TouchableOpacity onPress={() => { confirm() }} style={Styles.confirmButton}>
              <Text style={Styles.confirmText}>{`Yes`}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { close() }} style={Styles.cancelButton}>
              <Text style={Styles.cancelText}>{`No`}</Text>
            </TouchableOpacity>

          </View>

        </View>

      </View>
    </Modal>

  )
}

export default UnmatchedPopup;