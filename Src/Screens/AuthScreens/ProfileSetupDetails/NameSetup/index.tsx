import React, { useState, useRef } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  TextInput
} from 'react-native';
import Colors from '../../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import Images from '../../../../Styles/Images';
import SegmentedProgressBar from '../../../../Components/ProgressBar';


const NameSetup = (props: any) => {
  const { navigation, step, moveNext, setUserName } = props;
  const [name, setName] = useState("")

  const onSubmit = () => {
    // if (name == '') {

    // } else {
    //   setUserName(name)
    //   moveNext(step + 1)
    // }
    setUserName(name)
    moveNext(step + 1)
  }

  return (
    <View style={Styles.backgroundWrapper}>

      <View style={Styles.overlay}>
        <View style={Styles.card}>
          <View style={Styles.contentContainer}>

            <View style={Styles.segmentContainer}>
              <SegmentedProgressBar
                totalSegments={7}
                filledSegments={step}
                segmentColor={Colors.IceBlue}
                filledColor={Colors.Purple}
                segmentHeight={10} />
            </View>

            <View style={Styles.dataContainer}>
              <Text style={Styles.headerText}>{`👋 Whats your name?`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`People inside use their real names. We recommend using real name for credibility`}</Text>
              </View>
            </View>

            <View style={Styles.wrapper}>
              <TextInput style={Styles.textInput}
                value={name}
                placeholder={''}
                autoCapitalize={'words'}
                placeholderTextColor={Colors.SlateBlue}
                onChangeText={(value) => {
                  setName(value)
                }} />
            </View>

          </View>

          <View style={Styles.bottomContainer}>
            <View style={Styles.bottomWrapper}>

              <TouchableOpacity onPress={() => { navigation.goBack() }} style={Styles.backButton}>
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
    </View>
  );
}

export default NameSetup;