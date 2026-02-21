import React, { useState, useRef, useEffect } from 'react';
import { View, TouchableOpacity, Image, Text, Platform, PermissionsAndroid } from 'react-native';
import Styles from './Styles';
import Colors from "../../Styles/Colors";
import Ionic from 'react-native-vector-icons/Ionicons';
import Images from '../../Styles/Images';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import Geolocation from 'react-native-geolocation-service';
import Geocoding from 'react-native-geocoding';


const StateCountryInput = (props: any) => {
  const { locationRef } = props

  const [region, setRegion] = useState<any>({
    latitude: 48.864716,
    longitude: 2.349014,
    latitudeDelta: 0.015,
    longitudeDelta: 0.0121,
  });


  useEffect(() => {
    Geocoding.init('AIzaSyCQ4rovg5rIHOflWgGYhlNYJkdmR_ypb50');
    const fetchLocation = async () => {
      const hasPermission = await requestLocationPermission();
      if (hasPermission) {
        getCurrentLocation();
      }
    };
    fetchLocation();
  }, []);

  const hasPermissionIOS = async () => {

    const status = await Geolocation.requestAuthorization('whenInUse');
    if (status === 'granted') {
      getCurrentLocation();
      // return true;
    }

    if (status === 'denied') {
      console.log('Current location:', status);
      // Alert.alert(
      //   'Location permission denied',
      //   `Turn on Location Services to allow "${appConfig.displayName}" to determine your location.`,
      //   [
      //     { text: 'Go to Settings', onPress: openSetting },
      //     { text: "Don't Use Location", onPress: () => { } },
      //   ],
      // );
    }

    if (status === 'disabled') {
      console.log('Current location:', status);
      // Alert.alert(
      //   `Turn on Location Services to allow "${appConfig.displayName}" to determine your location.`,
      //   '',
      //   [
      //     { text: 'Go to Settings', onPress: openSetting },
      //     { text: "Don't Use Location", onPress: () => { } },
      //   ],
      // );
    }

    return false;
  };
  const requestLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      hasPermissionIOS()
    }

    else if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true; // iOS permissions are handled in Info.plist
  };

  const getCurrentLocation = async () => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // console.log('Current location:', position);
        setRegion({
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.0121,
        })
      },
      (error) => {
        console.error('Error getting location:', error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
    );
  };


  const onPlaceSelected = (data: any, details: any | null) => {
    if (details) {
      const { lat, lng } = details.geometry.location;
      const newRegion = {
        latitude: lat,
        longitude: lng,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      };

      setRegion(newRegion);
    }
  };

  const handleCloseButtonPress = () => {
    // Clear the input field without affecting the search functionality
    if (locationRef.current) {
      locationRef.current.setAddressText('') // Clear the input text
    }
  };


  return (
    <View style={Styles.container}>

      <View style={Styles.contentContainer}>
        <Text style={Styles.contentTitle}>{`Country, State`}</Text>
        <Image source={Images.crown} style={Styles.icon} />
      </View>

      <View style={Styles.searchContainer}>
        <GooglePlacesAutocomplete
          ref={locationRef}
          placeholder={"Enter Country, State"}
          debounce={200}
          timeout={20000}
          GooglePlacesDetailsQuery={{ fields: 'geometry', }}
          minLength={2}
          listViewDisplayed="auto"
          predefinedPlaces={[]}
          fetchDetails={true}
          enableHighAccuracyLocation={true}
          enablePoweredByContainer={false}
          disableScroll={true}
          currentLocation={false}
          onPress={onPlaceSelected}

          query={{
            key: 'AIzaSyCLsaIl22nP40VejQXKZMXir8jIMuaIYBY',
            language: 'en',
            timeout: 10000, // ✅ Add this
          }}
          renderDescription={row => row.description || ''}
          nearbyPlacesAPI="GooglePlacesSearch"
          renderRightButton={() => <TouchableOpacity>
            <Ionic name={"location"} size={24} style={[Styles.locIcon]} />
          </TouchableOpacity>}

          keyboardShouldPersistTaps={"handled"}
          onFail={(error) => console.log(error)}
          onNotFound={() => console.log("no results")}
          textInputProps={{
            placeholderTextColor: Colors.RegentGrey, // Change the placeholder color here
            style: Styles.textInput,
            clearButtonMode: "never",
          }}

          styles={{
            container: Styles.locationContainer,
            textInputContainer: Styles.headerContainer,
            textInput: Styles.textInputMain,
            predefinedPlacesDescription: {
              color: Colors.White
            },
            // description: Styles.descriptionDetail,
            poweredContainer: Styles.poweredListview,
            listView: Styles.locationListview,
            separator: Styles.seperateLine,
            row: Styles.listRow
          }}
        />
      </View>
      <Text style={Styles.noteTitle}>{`Country/State only available for premium members`}</Text>
    </View>
  );
};

export default StateCountryInput;