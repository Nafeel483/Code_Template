// components/HeightDropdown.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Styles from './Styles';
import Ionic from 'react-native-vector-icons/Ionicons';
import Colors from '../../Styles/Colors';
import Modal from 'react-native-modal';
import UserSignupData from '../../Datasets/UserSignupData';

interface HeightOption {
  label: string;
  value: number;
}



const HeightDropdown = (props: any) => {
  const { selectedHeight, setSelectedHeight } = props;
  const [modalVisible, setModalVisible] = useState(false);

  const onSelect = (option: HeightOption) => {
    setSelectedHeight(option);
    setModalVisible(false);
  };

  return (
    <View style={Styles.listMain}>

      <TouchableOpacity onPress={() => { setModalVisible(true) }}
        style={[Styles.listContainer]}>
        <View style={Styles.listWrapper}>
          <Text style={[Styles.listText]}>{`Height`}</Text>

          <View style={Styles.listRightWrap}>
            <Text style={Styles.listTextSelect}>{selectedHeight ? selectedHeight?.label : ''}</Text>
            <Ionic name={"chevron-down"} size={12} color={Colors.BlueGray} />
          </View>
        </View>
      </TouchableOpacity>

      {modalVisible == true && (
        <Modal isVisible={modalVisible}
          onBackdropPress={() => setModalVisible(false)}
          swipeDirection="down"
          onSwipeComplete={() => setModalVisible(false)}
          backdropColor={"rgba(0, 0, 0, 0.7)"}
          style={Styles.modalMainContainer}>
          <View style={Styles.modalContainer}>

            <View style={Styles.listItemWrapper}>
              <FlatList
                data={UserSignupData?.userHeight}
                keyExtractor={(item) => item?.value?.toString()}
                contentContainerStyle={Styles.listItemWrapper}
                renderItem={({ item, index }: any) => (
                  <View style={Styles.optionMain}>
                    <TouchableOpacity key={index}
                      style={Styles.option}
                      onPress={() => onSelect(item)}>
                      <Text style={Styles.optionText}>{item.label}</Text>
                    </TouchableOpacity>

                    <View style={Styles.line} />
                  </View>
                )} />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

export default HeightDropdown;
