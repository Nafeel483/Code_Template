import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import Colors from '../../Styles/Colors';


const MAX_IMAGES = 6;
const SCREEN_WIDTH = Dimensions.get('window').width;
const ITEM_SIZE = (SCREEN_WIDTH - 60) / 3.1; // Adjust padding/margin as needed

const ImageGridPicker = (props: any) => {
  const { images, setImages } = props;

  const pickImage = async (index: number) => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
    });

    if (!result.didCancel && result.assets?.[0].uri) {
      const updated = [...images];
      updated[index] = result.assets[0].uri;
      setImages(updated);
    }
  };

  const renderItem = ({ item, index }: { item: string | null; index: number }) => (
    <TouchableOpacity
      style={Styles.imageBox}
      onPress={() => pickImage(index)}
      activeOpacity={0.8}
    >
      {item ? (
        <Image source={{ uri: item }} style={Styles.image} />
      ) : (
        <Icon name={"add"} size={30} color={Colors.LavenderGray} />
      )}
    </TouchableOpacity>
  );

  const data = [...images];
  while (data.length < MAX_IMAGES) data.push(null); // Fill remaining with placeholders

  return (
    <View style={Styles.container}>
      <FlatList
        data={data}
        keyExtractor={(_, idx) => idx.toString()}
        numColumns={3}
        renderItem={renderItem}
        scrollEnabled={false}
        contentContainerStyle={{ gap: 10 }}
        columnWrapperStyle={Styles.imageMainWrap}
      />
    </View>
  );
};



export default ImageGridPicker;
