import React from 'react';
import { View, Image, Text } from 'react-native';
import Styles from './Styles';

type Avatar = {
  icon: any;
};

type Props = {
  avatars: Avatar[];
};

const AvatarCluster: React.FC<Props> = ({ avatars }) => {
  const maxVisible = 4;
  const extraCount = avatars.length > 4 ? avatars.length - 4 : 0;

  return (
    <View style={Styles.container}>
      {avatars[0] && (
        <Image source={avatars[0].icon} style={[Styles.avatar, Styles.avatarTopLeft]} />
      )}
      {avatars[1] && (
        <Image source={avatars[1].icon} style={[Styles.avatar, Styles.avatarTopRight]} />
      )}
      {avatars[2] && (
        <Image source={avatars[2].icon} style={[Styles.avatar, Styles.avatarBottomLeft]} />
      )}
      {avatars[3] && (
        <Image source={avatars[3].icon} style={Styles.mainAvatar} />
      )}
     
      {extraCount > 0 && (
        <View style={Styles.plusCircle}>
          <Text style={Styles.plusText}>{`+${extraCount}`}</Text>
        </View>
      )}
    </View>
  );
};



export default AvatarCluster;
