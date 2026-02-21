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
import UserSignupData from '../../../../Datasets/UserSignupData';


const OrientationSelection = (props: any) => {
  const { step, moveNext, setOrientation } = props;
  const [sexualOrientation, setUserOrientation] = useState<any>("")

  const onGeneSelect = (data: any) => {
    if (sexualOrientation == data?.name) {
      setUserOrientation('')
    }
    else {
      setUserOrientation(data?.name)
    }
  }

  const onSubmit = () => {
    // if (sexualOrientation == '') {

    // } else {
    //   setOrientation(sexualOrientation)
    //   moveNext(step + 1)
    // }
    setOrientation(sexualOrientation)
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
                filledSegments={3}
                segmentColor={Colors.IceBlue}
                filledColor={Colors.Purple}
                segmentHeight={10} />
            </View>

            <View style={Styles.dataContainer}>
              <Text style={Styles.headerText}>{`Your Sexual Orientation?`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`Please pick the sexual orientation that best describes you.`}</Text>
              </View>
            </View>

            {/* List Data */}
            {
              UserSignupData?.sexualOrientation?.map((item: any, keyID: any) => (
                <TouchableOpacity key={keyID} onPress={() => { onGeneSelect(item) }}
                  style={[sexualOrientation == item?.name ? Styles.listContainerSelect : Styles.listContainer]}>
                  <View style={Styles.listWrapper}>
                    <Text style={[sexualOrientation == item?.name ? Styles.listTextSelect : Styles.listText]}>{item?.name}</Text>
                    {
                      sexualOrientation == item?.name && (<Ionic name={"checkmark-circle"} size={24} color={Colors.Nero} />)
                    }
                  </View>
                </TouchableOpacity>
              ))
            }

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

export default OrientationSelection;