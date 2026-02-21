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


const SelectDatingType = (props: any) => {
  const { step, moveNext, datingType } = props;
  const [interestDate, setInterestDate] = useState<any>('')

  const onGeneSelect = (data: any) => {
    if (interestDate == data?.name) {
      setInterestDate('')
    }
    else {
      setInterestDate(data?.name)
    }
  }

  const onSubmit = () => {
    // if (interestDate == '') {

    // } else {
    //   datingType(interestDate)
    //   moveNext(step + 1)
    // }
    datingType(interestDate)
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
                filledSegments={4}
                segmentColor={Colors.IceBlue}
                filledColor={Colors.Purple}
                segmentHeight={10} />
            </View>

            <View style={Styles.dataContainer}>
              <Text style={Styles.headerText}>{`How do you identify?`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`We love that you're here. Pick the gender that best describes you, then add more about it if you like.`}</Text>
              </View>
            </View>

            {/* List Data */}
            {
              UserSignupData?.datingTypeData?.map((item: any, keyID: any) => (
                <TouchableOpacity key={keyID} onPress={() => { onGeneSelect(item) }}
                  style={[interestDate == item?.name ? Styles.listContainerSelect : Styles.listContainer]}>
                  <View style={Styles.listWrapper}>
                    <Text style={[interestDate == item?.name ? Styles.listTextSelect : Styles.listText]}>{item?.name}</Text>
                    {
                      interestDate == item?.name && (<Ionic name={"checkmark-circle"} size={24} color={Colors.Nero} />)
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

export default SelectDatingType;