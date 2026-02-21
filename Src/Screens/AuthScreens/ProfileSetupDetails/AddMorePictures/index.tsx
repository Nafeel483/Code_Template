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
import Button from '../../../../Components/Button';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import Images from '../../../../Styles/Images';
import ImageGridPicker from '../../../../Components/ImageGridPicker';

const AddMorePictures = (props: any) => {
  const { step, moveNext, setMorePic } = props;
  const [pic, setPic] = useState<any>([])





  const onSubmit = () => {
    // if (pic == '') {

    // } else {
    //   setProfilePic(pic)
    //   moveNext(step + 1)
    // }
    setMorePic(pic)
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
                filledSegments={6}
                segmentColor={Colors.IceBlue}
                filledColor={Colors.Purple}
                segmentHeight={10} />
            </View>

            <View style={Styles.dataContainer}>
              <Text style={Styles.headerText}>{`Add at-least 3 pictures`}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`You do you !Whether its you with your pet , eating your fav food, or in a place you love.`}</Text>
              </View>
            </View>

            {/* Add Pictures */}
            <View style={Styles.profileContainer}>
              <ImageGridPicker images={pic} setImages={(data: any) => { setPic(data) }} />

              {/* <View style={Styles.profilePicWrap}>
                <View style={Styles.addButtonWrap}>
                  <Ionic name={"add"} size={24} color={Colors.LavenderGray} />
                </View>
              </View> */}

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

export default AddMorePictures;