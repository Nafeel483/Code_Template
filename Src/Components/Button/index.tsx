import React, { useEffect } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity
} from 'react-native';


const Button = (props: any) => {
  const { nextScreen, buttonName, buttonStyle, titleStyle } = props;



  return (

    <TouchableOpacity onPress={() => { nextScreen() }}
      style={[buttonStyle]}>
      <Text style={titleStyle}>{buttonName}</Text>
    </TouchableOpacity>
  );
}

export default Button;