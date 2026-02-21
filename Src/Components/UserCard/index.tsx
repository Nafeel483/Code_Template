import React from "react";
import { View, Text, Image } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Ionic from 'react-native-vector-icons/Ionicons';
import Colors from "../../Styles/Colors";
import Images from "../../Styles/Images";
import Styles from "./Styles";


interface UserCardProps {
  role: string;
  name: string;
  age: number;
  location: string;
  profileImage: any;
  borderColor: string; // e.g., "#6A1B9A" (purple) or "#FDD835" (yellow)
  starColor: string;   // e.g., "#6A1B9A" or "#FDD835"
}

const UserCard: React.FC<UserCardProps> = ({
  role,
  name,
  age,
  location,
  profileImage,
  borderColor,
  starColor,
}) => {
  return (
    <View style={Styles.container}>
      <View style={[Styles.imageContainer, { borderColor }]}>
        <Image
          source={profileImage}
          style={Styles.profileImage}
        />
        {/* Mic icon */}
        <View style={Styles.micIcon}>
          <Icon name="microphone" size={16} color={Colors.BlueGray} />
        </View>
        {/* Checkmark icon */}
        <View style={Styles.checkIcon}>
          <Ionic name="checkmark-circle" size={20} color={Colors.Purple} />
        </View>
      </View>

      <Text style={Styles.roleText}>{role}</Text>

      <View style={Styles.nameRow}>
        <Text style={Styles.nameText}>{name}</Text>
        <Text style={Styles.dot}>{` • `}</Text>
        <Text style={Styles.ageText}>{age}</Text>
        {
          role == "Participant" ? (
            <Image source={Images.ballon} style={Styles.icon} />
          ) : role == "Audience" ? (
            <Image source={Images.headPhone} style={Styles.icon} />
          ) : (
            <Icon name="star-circle" size={16} color={starColor} style={Styles.star} />
          )
        }
      </View>

      <Text style={Styles.locationText}>{location}</Text>
    </View>
  );
};


export default UserCard;
