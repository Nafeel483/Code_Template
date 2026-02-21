import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput
} from 'react-native';
import Styles from "./Styles";
import Modal from 'react-native-modal';
import DateTimePicker from '@react-native-community/datetimepicker';


const DatePickPopup = (props: any) => {
  const { open, close, confirm } = props;

  const [date, setDate] = useState<Date>(new Date());
  const [dob, setDob] = useState<any>()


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
          <TouchableOpacity onPress={() => { close() }}>
            <Text style={Styles.cancelText}>{`Cancel`}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => { confirm(dob) }}>
            <Text style={Styles.confirmText}>{`Confirm`}</Text>
          </TouchableOpacity>
        </View>

        <View style={Styles.line} />

        <View style={Styles.mainWrapper}>

          <DateTimePicker
            value={date}
            mode="date"
            display={"spinner"}
            onChange={(event, selectedDate) => {
              setDob(selectedDate)
            }}
            maximumDate={new Date()}
          />
        </View>

      </View>
    </Modal>

  )
}

export default DatePickPopup;