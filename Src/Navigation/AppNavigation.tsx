
import React from 'react';
import { Platform } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { enableScreens } from 'react-native-screens';

import BottomTabView from './BottomNavigation';

import Splash from '../Screens/Splash';
import WelcomeScreen from '../Screens/WelcomeScreen';
import Login from '../Screens/AuthScreens/Login';
import SignUp from '../Screens/AuthScreens/SignUp';
import Verification from '../Screens/AuthScreens/Verification';
import ProfileSetupDetails from '../Screens/AuthScreens/ProfileSetupDetails';
import SetupSuccess from '../Screens/AuthScreens/ProfileSetupDetails/SetupSuccess';

import FilterScreen from '../Screens/MainScreens/Filter';
import ChatRoom from '../Screens/MainScreens/ChatRoom';
import InCall from '../Screens/MainScreens/InCall';

type RootStackParamList = {

  Splash: undefined,
  WelcomeScreen: undefined,
  Login: undefined,
  SignUp: undefined,
  Verification: undefined,
  ProfileSetupDetails: undefined,
  SetupSuccess: undefined,
  BottomTabView: undefined,


  FilterScreen: undefined,
  ChatRoom: undefined,
  InCall: undefined,
  // PreviewSaleQuotation: undefined,
  // OrderHistory: undefined,
  // ItemReturn: undefined,
  


};

// type AuthStackParamList = {
//   Login: { value: string } | undefined,
// };


enableScreens();


const RootStack = createStackNavigator<RootStackParamList>();
const navigationRef = React.createRef<any>();


export const setNavigator = (nav: any) => {
  const navigator = nav;
};
export function navigate(name: any, params: any) {
  navigationRef.current?.navigate(name, params);
}

export default function RootNavigator() {
  return (

    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}>
        <RootStack.Screen name='Splash' component={Splash} options={{ headerShown: false }} />
        <RootStack.Screen name='WelcomeScreen' component={WelcomeScreen} options={{ headerShown: false }} />
        <RootStack.Screen name='Login' component={Login} options={{ headerShown: false }} />
        <RootStack.Screen name='SignUp' component={SignUp} options={{ headerShown: false }} />
        <RootStack.Screen name='Verification' component={Verification} options={{ headerShown: false }} />
        
        <RootStack.Screen name='ProfileSetupDetails' component={ProfileSetupDetails} options={{ headerShown: false }} />
        <RootStack.Screen name='SetupSuccess' component={SetupSuccess} options={{ headerShown: false }} />
        <RootStack.Screen name='BottomTabView' component={BottomTabView} options={{ headerShown: false }} />
        <RootStack.Screen name='FilterScreen' component={FilterScreen} options={{ headerShown: false }} />
        <RootStack.Screen name='ChatRoom' component={ChatRoom} options={{ headerShown: false }} />
        <RootStack.Screen name='InCall' component={InCall} options={{ headerShown: false }} />
        
        {/* <RootStack.Screen name='BottomTabView' component={BottomTabView} options={{ headerShown: false }} /> */}
        {/* <RootStack.Screen name='BottomTabView' component={BottomTabView} options={{ headerShown: false }} /> */}
        {/* <RootStack.Screen name='BottomTabView' component={BottomTabView} options={{ headerShown: false }} /> */}
        {/* <RootStack.Screen name='BottomTabView' component={BottomTabView} options={{ headerShown: false }} /> */}
       

        {/* OTPVerification */}
      </RootStack.Navigator>
    </NavigationContainer>

  );
}

