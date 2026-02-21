import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image
} from 'react-native';
import Colors from "../../Styles/Colors";
import Styles from "./Styles";
import Modal from 'react-native-modal';
import Ionic from 'react-native-vector-icons/Ionicons';
import Images from '../../Styles/Images';


const PREMIUM_DATA = [
  {
    id: `1`,
    name: `Unlimited Likes`,
  },
  {
    id: `2`,
    name: `Advanced filters`,
  },
  {
    id: `3`,
    name: `Travel Mode`,
  },
  {
    id: `4`,
    name: `Incognito Mode`,
  },
  {
    id: `5`,
    name: `Unlimited Matches`,
  },
  {
    id: `6`,
    name: `Unlimited Extends`,
  },
  {
    id: `7`,
    name: `Rematch`,
  },
]

const BuyPremiumPopup = (props: any) => {
  const { open, close, confirm } = props;


  return (

    <Modal
      // avoidKeyboard={true}
      isVisible={open}
      onBackdropPress={() => close()}
      backdropColor={"rgba(0, 0, 0, 0.7)"}
      style={Styles.modalMainContainer}>
      <View style={Styles.modalContainer}>

        <View style={Styles.line} />

        <View style={Styles.headerWrapper}>

          <TouchableOpacity onPress={() => { close() }} style={Styles.closeButton}>
            <Ionic name={"close"} size={18} color={Colors.SlateBlue} />
          </TouchableOpacity>
        </View>



        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={Styles.scrollContent}>

            <View style={Styles.titleDataWrapper}>
              <Text style={Styles.titleText}>{`Call Limit of 10 minutes has crossed.`}</Text>
              <Text style={Styles.descriptionText}>{`Make sure your age is correct as you cannot change it later.`}</Text>
            </View>

            <View style={Styles.premiumContainer}>
              <View style={Styles.premiumWrap}>

                <View style={Styles.includeWrapper}>
                  <Text style={Styles.includeText}>{`What’s Included`}</Text>
                </View>
                {/* List Premium */}
                {
                  PREMIUM_DATA?.map((item, keyID) => (
                    <View key={keyID} style={Styles.listContainer}>
                      <Text style={Styles.listTitle}>{item?.name}</Text>
                      <Image source={Images.tick} style={Styles.icon} />
                    </View>
                  ))
                }
              </View>
            </View>

            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              style={Styles.cardContainer}>

              {/* 1 Month */}
              <TouchableOpacity style={Styles.cardWrap}>
                <View style={Styles.cardInner}>
                  <Text style={Styles.cardTitle}>{`1`}</Text>
                  <Text style={Styles.durationText}>{`month`}</Text>

                  <View style={Styles.priceWrapper}>
                    <Text style={Styles.priceText}>{`$19.99`}</Text>
                  </View>
                  <Text style={Styles.popularText}>{`Most Popular`}</Text>
                </View>
              </TouchableOpacity>

              {/* 3 Months */}
              <TouchableOpacity style={Styles.cardWrap}>
                <View style={Styles.cardInner}>
                  <Text style={Styles.cardTitle}>{`3`}</Text>
                  <Text style={Styles.durationText}>{`months`}</Text>

                  <View style={Styles.priceWrapper}>
                    <Text style={Styles.priceText}>{`$39.99`}</Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* 6 Months */}
              <TouchableOpacity style={Styles.cardWrap}>
                <View style={Styles.cardInner}>
                  <Text style={Styles.cardTitle}>{`6`}</Text>
                  <Text style={Styles.durationText}>{`months`}</Text>

                  <View style={Styles.priceWrapper}>
                    <Text style={Styles.priceText}>{`$99.99`}</Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* Lifetime  */}
              <TouchableOpacity style={Styles.cardWrap}>
                <View style={Styles.cardInner}>
                  <Ionic name={"infinite"} size={48} style={Styles.lifetimeIcon} />
                  <Text style={Styles.durationText}>{`Lifetime`}</Text>

                  <View style={Styles.priceWrapper}>
                    <Text style={Styles.priceText}>{`$129.99`}</Text>
                  </View>
                  <Text style={Styles.popularText}>{`Save 20%`}</Text>
                </View>
              </TouchableOpacity>

            </ScrollView>



          </View>
        </ScrollView>

      </View>
    </Modal>

  )
}

export default BuyPremiumPopup;