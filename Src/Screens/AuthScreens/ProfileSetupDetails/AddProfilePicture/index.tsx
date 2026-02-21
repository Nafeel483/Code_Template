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

const AddProfilePicture = (props: any) => {
  const { step, moveNext, setProfilePic } = props;
  const [pic, setPic] = useState<any>(null)


  const openCamera = () => {
    const options: any = {
      mediaType: 'photo',
      maxWidth: 800,
      maxHeight: 600,
      quality: 1,
    };

    launchCamera(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        console.log('Image URI: ', response.assets?.[0].uri);
        setPic(response.assets?.[0].uri)
      }
    });
  }
  const openGallery = () => {
    const options: any = {
      mediaType: 'photo',
      maxWidth: 800,
      maxHeight: 600,
      quality: 1,
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        console.log('Image URI: ', response.assets?.[0].uri);
        setPic(response.assets?.[0].uri)
      }
    });
  };

  const onSubmit = () => {
    // if (pic == '') {

    // } else {
    //   setProfilePic(pic)
    //   moveNext(step + 1)
    // }
    setProfilePic(pic)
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
              <Text style={Styles.headerText}>{`Add a profile picture 😎 `}</Text>

              <View style={Styles.descriptionWrap}>
                <Text style={Styles.descriptionText}>{`Please make sure the profile picture is clear.`}</Text>
              </View>
            </View>

            {
              pic == null ? (
                <View style={Styles.profileContainer}>
                  {/* Profile Avatar */}
                  <View style={Styles.profileAvatarWrap}>
                    <Image source={Images.user} style={Styles.userIcon} />
                  </View>
                  <Text style={Styles.profileText}>{`Take a photo or select from gallery`}</Text>
                </View>
              ) : (
                <View style={Styles.profileContainer}>
                  {/* Profile Avatar */}
                  <Image source={{ uri: pic }} style={Styles.profilePicIcon} />

                  <TouchableOpacity onPress={() => { setPic(null) }} style={Styles.retakeButton}>
                    <Image source={Images.reload} style={Styles.retakeIcon} />
                    <Text style={Styles.retakeText}>{`Re-take`}</Text>
                  </TouchableOpacity>
                </View>
              )
            }

          </View>

          <View style={Styles.bottomContainer}>
            {/* {
              pic == null ? (
                <View style={Styles.beforeAddPicWrapper}>
                  <Button nextScreen={() => { openCamera() }} buttonName={"Take Photo"} buttonStyle={Styles.photoButton} titleStyle={Styles.photoText} />
                  <Button nextScreen={() => { openGallery() }} buttonName={"Open Gallery"} buttonStyle={Styles.galleryButton} titleStyle={Styles.galleryText} />
                </View>
              ) : ( */}
                <View style={Styles.bottomWrapper}>
                  <TouchableOpacity onPress={() => { onPrevious() }} style={Styles.backButton}>
                    <Ionic name={"arrow-back"} size={20} color={Colors.BlueGray} />
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => { onSubmit() }} style={Styles.nextButton}>
                    <Text style={Styles.buttonText}>{`Next`}</Text>
                    <Ionic name={"arrow-forward"} size={20} style={Styles.nextIcon} />
                  </TouchableOpacity>
                </View>
              {/* )
            } */}
          </View>
        </View>


      </View>
    </View>
  );
}

export default AddProfilePicture;