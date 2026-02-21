import React, { useState, useRef } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  Switch
} from 'react-native';
import Colors from '../../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import SegmentedProgressBar from '../../../../Components/ProgressBar';
import UserSignupData from '../../../../Datasets/UserSignupData';


const InterestedGenre = (props: any) => {
  const { step, moveNext, setInterest } = props;
  const [interstGene, setInterestGene] = useState<any>('')
  const [isEnabled, setIsEnabled] = useState(true);
  const toggleSwitch = () => setIsEnabled(prev => !prev);


  const onGeneSelect = (data: any) => {
    if (interstGene == data?.name) {
      setInterestGene('')
    }
    else {
      setInterestGene(data?.name)
    }
  }

  const onSubmit = () => {
    // if (interstGene == '') {

    // } else {
    //   setInterest(interstGene)
    //   moveNext(step + 1)
    // }
    setInterest(interstGene)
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
              <Text style={Styles.headerText}>{`Who would you like to meet?`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`Please select to who you would like to meet. You can always change it later`}</Text>
              </View>
            </View>

            <View style={Styles.toogleContainer}>
              <Switch
                trackColor={{ false: Colors.RegentGrey, true: Colors.Nero }}
                thumbColor={Colors.White}
                onValueChange={toggleSwitch}
                value={isEnabled}
                style={Styles.switch}
              />
              <Text style={Styles.toogleText}>{`I am open to date everyone`}</Text>
            </View>

            {/* List Data */}
            {
              UserSignupData?.genderData?.map((item: any, keyID: any) => (
                <TouchableOpacity key={keyID} onPress={() => { onGeneSelect(item) }}
                  style={[interstGene == item?.name ? Styles.listContainerSelect : Styles.listContainer]}>
                  <View style={Styles.listWrapper}>
                    <Text style={[interstGene == item?.name ? Styles.listTextSelect : Styles.listText]}>{item?.name}</Text>
                    {
                      interstGene == item?.name && (<Ionic name={"checkmark-circle"} size={24} color={Colors.Nero} />)
                    }
                  </View>
                </TouchableOpacity>
              ))
            }

            <View style={Styles.toogleContainer}>
              <Ionic name={"eye-off"} size={25} color={Colors.LavenderGray} />
              <Text style={Styles.noticeText}>{`You'll only be shown to people looking to date your gender. It will not be shown to other users.`}</Text>
            </View>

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

export default InterestedGenre;