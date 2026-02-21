import React, { useState, useRef } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  Platform,
  TextInput
} from 'react-native';
import Colors from '../../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import Images from '../../../../Styles/Images';
import SegmentedProgressBar from '../../../../Components/ProgressBar';
import DatePickPopup from '../../../../Components/DatePickPopup';
import moment from 'moment';
import AgeCountPopup from '../../../../Components/AgeCountPopup';


const DobSetup = (props: any) => {
  const { userFullname, step, moveNext, setUserDob } = props;
  const [open, setOpen] = useState(false)
  const [openAge, setOpenAge] = useState(false)
  const [dob, setDob] = useState<any>("")
  const [age, setAge] = useState<any>()


  const calculateAge = (birthDate: Date): number => {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  const closePopup = () => {
    setOpen(false)
  }
  const confirmDob = (selectedDate: any) => {
    setDob(selectedDate)
    const calculatedAge = calculateAge(selectedDate);
    setAge(calculatedAge)
    setOpen(false)
    setOpenAge(true)
  }

  const closeAgePopup = () => {
    setOpenAge(false)
  }

  const confirmAge = () => {
    setOpenAge(false)
  }

  const onSubmit = () => {
    // if (dob == '') {

    // } else {
    //   setUserDob(dob)
    //   moveNext(step + 1)
    // }
    setUserDob(dob)
    moveNext(step + 1)
  }
  const onPrevious = () => {
    moveNext(step - 1)
  }

  return (
    <View style={Styles.backgroundWrapper}>

      <View style={Styles.overlay}>
        <View style={Styles.card}>
          <View style={Styles.contentContainer}>

            <View style={Styles.segmentContainer}>
              <SegmentedProgressBar
                totalSegments={7}
                filledSegments={2}
                segmentColor={Colors.IceBlue}
                filledColor={Colors.Purple}
                segmentHeight={10} />
            </View>

            <View style={Styles.dataContainer}>
              <Text style={Styles.headerText}>{`${userFullname} is a great name, let’s pick your date of birth.`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`Please add your date of birth. We recommend using real info for credibility.`}</Text>
              </View>
            </View>

            <TouchableOpacity onPress={() => { setOpen(true) }} style={Styles.wrapper}>
              <Text style={[Styles.textInput, { color: dob != "" ? Colors.Nero : Colors.LavenderGray }]}>{dob != "" ? moment(dob).format('DD/MM/YYYY') : "dd / mm / yy"}</Text>
              <Ionic name="calendar" size={22} style={Styles.inputIcon} />
            </TouchableOpacity>



          </View>

          <View style={Styles.bottomContainer}>
            <View style={Styles.bottomWrapper}>

              <TouchableOpacity onPress={() => { onPrevious() }} style={Styles.backButton}>
                <Ionic name={"arrow-back"} size={20} color={Colors.BlueGray} />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => { onSubmit() }} style={Styles.nextButton}>
                <Text style={Styles.buttonText}>{`Next`}</Text>
                <Ionic name={"arrow-forward"} size={20} style={Styles.nextIcon} />
              </TouchableOpacity>

            </View>
          </View>
        </View>
      </View>

      {
        open == true && (
          <DatePickPopup open={open} close={closePopup} confirm={confirmDob} />
        )
      }
      {
        openAge == true && (
          <AgeCountPopup open={openAge} close={closeAgePopup} age={age} confirm={confirmAge} />
        )
      }

    </View>

  );
}

export default DobSetup;