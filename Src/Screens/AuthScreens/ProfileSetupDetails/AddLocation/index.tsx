import React, { useState, useRef } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
} from 'react-native';
import Colors from '../../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import SegmentedProgressBar from '../../../../Components/ProgressBar';
import MapLocation from '../../../../Components/Map';

const AddLocation = (props: any) => {
  const { navigation, step, moveNext, setProfilePic } = props;
  const [pic, setPic] = useState<any>(null)



  const onSubmit = () => {
    // if (pic == '') {

    // } else {
    //   setProfilePic(pic)
    //   moveNext(step + 1)
    // }
    navigation.navigate("SetupSuccess")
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
                filledSegments={7}
                segmentColor={Colors.IceBlue}
                filledColor={Colors.Purple}
                segmentHeight={10} />
            </View>

            <View style={Styles.dataContainer}>
              <Text style={Styles.headerText}>{`Where do you live?`}</Text>

              {/* <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`Please make sure the profile picture is clear.`}</Text>
              </View> */}
            </View>

            <MapLocation />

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
    </View>
  );
}

export default AddLocation;