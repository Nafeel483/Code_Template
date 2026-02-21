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
import HeightDropdown from '../../../../Components/UserHeight';

interface HeightOption {
  label: string;
  value: string;
}


const generateHeightOptions = (): HeightOption[] => {
  const options: HeightOption[] = [];
  for (let i = 120; i <= 220; i++) {
    const feet = Math.floor(i / 30.48);
    const inches = Math.round((i / 2.54) % 12);
    const label = `${feet}'${inches}" (${i} cm)`;
    options.push({ label, value: `${i}` });
  }
  return options;
};

const MoreUserInfo = (props: any) => {
  const { step, moveNext, setUserInfo } = props;
  const [height, setHeight] = useState<any>('')
  const [kids, setKids] = useState<any>('No')
  const [useAlcohol, setUseAlcohol] = useState<any>('No')
  const [smoke, setSmoke] = useState<any>('No')

  const heightOptions = generateHeightOptions();


  const onSubmit = () => {
    const Data = {
      userHeight: height,
      isKids: kids,
      useAlcohol: useAlcohol,
      isSmoking: smoke
    }
    setUserInfo(Data)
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
              <Text style={Styles.headerText}>{`A little bit more about you`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`Please add all the information below. We recommend using real info for credibility `}</Text>
              </View>
            </View>

            {/* Height Data */}
            <HeightDropdown setSelectedHeight={(data: any) => { setHeight(data) }} selectedHeight={height} />



            <View style={Styles.line} />

            {/* Do you have kids? */}
            <View style={Styles.optionsHeadContainer}>
              <Text style={Styles.optionHeadText}>{`Do you have kids?`}</Text>
            </View>
            <View style={Styles.optionsContainer}>
              <View style={Styles.optionWrapContainer}>
                <View style={Styles.optionsWrap}>
                  <TouchableOpacity onPress={() => { setKids("Yes") }}
                    style={[kids == 'Yes' ? Styles.kidsInputButtonBold : Styles.kidsInputButton]}>
                    <Text style={kids == 'Yes' ? Styles.optionTextBold : Styles.optionText}>{`Yes`}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => { setKids("No") }}
                    style={[kids == 'No' ? Styles.kidsInputButtonBold : Styles.kidsInputButton]}>
                    <Text style={kids == 'No' ? Styles.optionTextBold : Styles.optionText}>{`No`}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={Styles.line} />

            {/* Alcohol Use? */}
            <View style={Styles.optionsHeadContainer}>
              <Text style={Styles.optionHeadText}>{`Alcohol Use?`}</Text>
            </View>
            <View style={Styles.optionsContainer}>
              <View style={Styles.optionWrapContainer}>
                <View style={Styles.optionsWrap}>
                  <TouchableOpacity onPress={() => { setUseAlcohol("Yes") }}
                    style={[useAlcohol == 'Yes' ? Styles.optionButtonBold : Styles.optionButton]}>
                    <Text style={useAlcohol == 'Yes' ? Styles.optionTextBold : Styles.optionText}>{`Yes`}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => { setUseAlcohol("Sometime") }}
                    style={[useAlcohol == 'Sometime' ? Styles.optionButtonBold : Styles.optionButton]}>
                    <Text style={useAlcohol == 'Sometime' ? Styles.optionTextBold : Styles.optionText}>{`Sometime`}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => { setUseAlcohol("No") }}
                    style={[useAlcohol == 'No' ? Styles.optionButtonBold : Styles.optionButton]}>
                    <Text style={useAlcohol == 'No' ? Styles.optionTextBold : Styles.optionText}>{`No`}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            <View style={Styles.line} />

            {/* Smoke Cigarette? */}
            <View style={Styles.optionsHeadContainer}>
              <Text style={Styles.optionHeadText}>{`Smoke Cigarette?`}</Text>
            </View>
            <View style={Styles.optionsContainer}>
              <View style={Styles.optionWrapContainer}>
                <View style={Styles.optionsWrap}>
                  <TouchableOpacity onPress={() => { setSmoke("Yes") }}
                    style={[smoke == 'Yes' ? Styles.optionButtonBold : Styles.optionButton]}>
                    <Text style={smoke == 'Yes' ? Styles.optionTextBold : Styles.optionText}>{`Yes`}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => { setSmoke("Sometime") }}
                    style={[smoke == 'Sometime' ? Styles.optionButtonBold : Styles.optionButton]}>
                    <Text style={smoke == 'Sometime' ? Styles.optionTextBold : Styles.optionText}>{`Sometime`}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => { setSmoke("No") }}
                    style={[smoke == 'No' ? Styles.optionButtonBold : Styles.optionButton]}>
                    <Text style={smoke == 'No' ? Styles.optionTextBold : Styles.optionText}>{`No`}</Text>
                  </TouchableOpacity>
                </View>
              </View>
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

export default MoreUserInfo;