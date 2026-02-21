import React from 'react';
import {
  View,
  Image,
  Dimensions,
  Text,
  TouchableOpacity
} from 'react-native';

import Images from '../Styles/Images';
import Colors from '../Styles/Colors';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';


import Home from "../Screens/MainScreens/Home";
import Explore from "../Screens/MainScreens/Explore";
import Chat from "../Screens/MainScreens/Chat";
import Profile from "../Screens/MainScreens/Profile";


const widthScreen = Dimensions.get('window').width;

type BottomStackParamList = {
  HomeTab: undefined,
  ExploreTab: undefined,
  ChatTab: undefined,
  ProfileTab: undefined,
};
type ExploreStackParamList = {
  Explore: undefined,
};
type HomeStackParamList = {
  Home: undefined,
  // AllSessions: undefined,
  // UsersProfile: undefined,
  // CommentPost: undefined,
  // Earnings: undefined
};
type ChatStackParamList = {
  Chat: undefined,
};
type ProfileStackParamList = {
  Profile: undefined,
};



// const navigationRef = React.createRef<any>();

// export function navigate(name: any, params: any) {
//   navigationRef.current?.navigate(name, params);
// }

const Tab = createBottomTabNavigator<BottomStackParamList>();
const ExploreStack = createStackNavigator<ExploreStackParamList>();
const HomeStack = createStackNavigator<HomeStackParamList>();
const ChatStack = createStackNavigator<ChatStackParamList>();
const ProfileStack = createStackNavigator<ProfileStackParamList>();




export const ExploreStacks = () => {
  return (
    <ExploreStack.Navigator initialRouteName="Explore"
      screenOptions={{
        headerShown: false,
      }}>
      <ExploreStack.Screen name="Explore" component={Explore} />

    </ExploreStack.Navigator>
  );
}

export const HomeStacks = () => {
  return (
    <HomeStack.Navigator initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}>
      <HomeStack.Screen name="Home" component={Home} />
      {/* <HomeStack.Screen name="AllSessions" component={AllSessions} /> */}


    </HomeStack.Navigator>
  );
}

const ChatStacks = () => {
  return (
    <ChatStack.Navigator initialRouteName="Chat"
      screenOptions={{
        headerShown: false,
      }}>
      <ChatStack.Screen name="Chat" component={Chat} />

    </ChatStack.Navigator>
  )
}

const ProfileStacks = () => {
  return (
    <ProfileStack.Navigator initialRouteName="Profile"
      screenOptions={{
        headerShown: false,
      }}>
      <ProfileStack.Screen name="Profile" component={Profile} />

    </ProfileStack.Navigator>
  )
}


export const BottomTabView = (props: any) => {
  // let unreadChatCount = props?.chat?.unreadChatCount?.count ? props?.chat?.unreadChatCount?.count : 0
  let unreadChatCount = 1
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let image;
          let name;
          if (route.name === 'HomeTab') {
            image = Images.home;
          }
          else if (route.name === 'ExploreTab') {
            image = Images.explore;
          }
          else if (route.name === 'ChatTab') {
            image = Images.chat;
          }
          else if (route.name === 'ProfileTab') {
            image = Images.profile;
          }


          return (
            <View style={{ alignSelf: 'center', alignItems: 'center', justifyContent: 'center', height: 68, alignContent: "center" }}>
              <Image source={image} style={{
                marginTop: hp(3),
                width: 24,
                height: 24,
                tintColor: focused ? Colors.Purple : Colors.HawkesBlue
              }} />
            </View>
          );
        },
        tabBarStyle: {
          height: 68,
          width: widthScreen / 1.12,
          alignSelf: "center",
          backgroundColor: Colors.White,
          borderColor: Colors.White,
          justifyContent: "center",
          alignItems: "center",
          alignContent: "center",
          borderRadius: 40,
          // position: 'absolute',
          bottom: hp(4),
          zIndex: 1,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,
          elevation: 5,
        },

        tabBarShowLabel: false
      })}>

      <Tab.Screen name="HomeTab" component={HomeStacks} />
      <Tab.Screen name="ExploreTab" component={ExploreStacks} />
      <Tab.Screen name="ChatTab" component={ChatStacks} />
      <Tab.Screen name="ProfileTab" component={ProfileStacks} />
    </Tab.Navigator>
  );
}

export default BottomTabView;