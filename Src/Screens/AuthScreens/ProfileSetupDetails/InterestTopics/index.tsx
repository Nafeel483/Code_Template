import React, { useState, useRef } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import Colors from '../../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import SegmentedProgressBar from '../../../../Components/ProgressBar';
import UserSignupData from '../../../../Datasets/UserSignupData';
import ActivityChoose from '../../../../Components/ActivityChoose';


const InterestTopics = (props: any) => {
  const { step, moveNext, setInterestTopics } = props;
  const [topics, setTopics] = useState<any>([])


  const onSubmit = () => {
    // if (topics?.length == 0) {

    // } else {
    //   setUserGene(topics)
    //   moveNext(step + 1)
    // }
    setInterestTopics(topics)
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
                filledSegments={5}
                segmentColor={Colors.IceBlue}
                filledColor={Colors.Purple}
                segmentHeight={10} />
            </View>

            <View style={Styles.dataContainer}>
              <Text style={Styles.headerText}>{`Choose 5 things you're really into.`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`You can choose more than one answer and change it any time.`}</Text>
              </View>
            </View>

            {/* List Data */}
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={Styles.scrollContent}>
                <ActivityChoose data={UserSignupData?.interestTopics} selected={topics} setSelectedItem={(data: any) => { setTopics(data) }} />
              </View>
            </ScrollView>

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

export default InterestTopics;