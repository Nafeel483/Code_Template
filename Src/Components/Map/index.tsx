import React, { useState, useRef } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
  ImageBackground,
} from 'react-native';
import Styles from './Styles';
import MapView, { PROVIDER_DEFAULT, PROVIDER_GOOGLE, Marker } from 'react-native-maps';
import GetLocation from 'react-native-get-location';
import Colors from '../../Styles/Colors';
import Images from '../../Styles/Images';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';

const GOOGLE_API_KEY = 'AIzaSyCQ4rovg5rIHOflWgGYhlNYJkdmR_ypb50';

const MapLocation = (props: any) => {

  const mapRef = useRef<any>(null);
  let locationRef = useRef<any>(null);

  const [region, setRegion] = useState<any>({
    latitude: 37.4316,
    longitude: 78.6569,
    latitudeDelta: 0.015,
    longitudeDelta: 0.0121,
  });
  const [location, setLocation] = useState<any>("");
  const [address, setAddress] = useState<string | null>(null);


  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const getCurrentLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      console.warn('Permission denied');
      return;
    }

    GetLocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 60000,
    })
      .then(position => {
        console.log(position);
        const { latitude, longitude } = position;
        console.log('Location:', position);
        setLocation(position);
        setRegion({
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.015,
          longitudeDelta: 0.0121,
        })
      })
      .catch(error => {
        const { code, message } = error;
        console.warn(code, message);
      })
  };


  useFocusEffect(
    React.useCallback(() => {
      return () => {
        getCurrentLocation();
      };
    }, [])
  );


  const getAddressFromCoords = async (lat: number, lng: number): Promise<string | null> => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_API_KEY}`
      );

      if (
        response.data.status === 'OK' &&
        response.data.results &&
        response.data.results.length > 0
      ) {
        return response.data.results[0].formatted_address;
      } else {
        console.warn('No address found');
        return null;
      }
    } catch (error) {
      console.error('Error in reverse geocoding:', error);
      return null;
    }
  };



  return (
    <View style={Styles.container}>
    
      <MapView ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={Styles.map}
        initialRegion={region}
        region={region}
        userLocationPriority={'high'}
        showsUserLocation={false}
        showsMyLocationButton={false}
        followsUserLocation={true}
        // customMapStyle={styles.customMapStyle}
        onRegionChangeComplete={(newRegion, gesture) => {
          if (gesture.isGesture) {
            setRegion(newRegion)
          }
        }}>
        {region && (
          <Marker coordinate={{ latitude: region.latitude, longitude: region.longitude }}
            anchor={{ x: 0.5, y: 1 }}>
            <ImageBackground source={Images.markCustom} style={Styles.customMarker}>
              <Text style={Styles.markerTitle}>{``}</Text>
            </ImageBackground>
          </Marker>
        )}
      </MapView>

      <View style={Styles.mainHeadContainer}>

        <View style={Styles.geolocateContainer}>
          <TouchableOpacity onPress={() => { getCurrentLocation() }}
            style={Styles.geolocateWrap}>
            <Image source={Images.locPin} style={Styles.pinStyle} />
            <Text style={Styles.geolocateText}>{`Choose Precise Location`}</Text>
          </TouchableOpacity>
        </View>

      </View>

    </View>
  );
};

export default MapLocation;