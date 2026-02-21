import React, { useState, useRef } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  FlatList
} from 'react-native';
import Colors from '../../../../Styles/Colors';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import SegmentedProgressBar from '../../../../Components/ProgressBar';
import UserSignupData from '../../../../Datasets/UserSignupData';


const EthnicitySelection = (props: any) => {
  const { step, moveNext, setEthnicity } = props;
  const [ethnicity, setUserEthnicity] = useState<any>("")

  const onGeneSelect = (data: any) => {
    if (ethnicity == data?.name) {
      setUserEthnicity('')
    }
    else {
      setUserEthnicity(data?.name)
    }
  }

  const onSubmit = () => {
    // if (ethnicity == '') {

    // } else {
    //   setEthnicity(ethnicity)
    //   moveNext(step + 1)
    // }
    setEthnicity(ethnicity)
    moveNext(step + 1)
  }
  const onPrevious = () => {
    moveNext(step - 1)
  }

  const renderItem: any = ({ item, index }: any) => (
    <TouchableOpacity key={index} onPress={() => { onGeneSelect(item) }}
      style={[ethnicity == item?.name ? Styles.listContainerSelect : Styles.listContainer]}>
      <View style={Styles.listWrapper}>
        <Text style={[ethnicity == item?.name ? Styles.listTextSelect : Styles.listText]}>{item?.name}</Text>
        {
          ethnicity == item?.name && (<Ionic name={"checkmark-circle"} size={24} color={Colors.Nero} />)
        }
      </View>
    </TouchableOpacity>
  );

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
              <Text style={Styles.headerText}>{`What’s your ethnicity?`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`Please select your ethnicity. We recommend using real info for credibility.`}</Text>
              </View>
            </View>

            {/* List Data */}
            <FlatList
              data={UserSignupData?.ethnicity}
              renderItem={renderItem}
              keyExtractor={(item) => item.id?.toString()}
              showsVerticalScrollIndicator={false}
              removeClippedSubviews={true}
              contentContainerStyle={Styles.listMainContent} />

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

export default EthnicitySelection;