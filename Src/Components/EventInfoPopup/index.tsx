import React, { useState } from 'react';
import {
  View,
  Image,
  Text,
  ScrollView,
  TouchableOpacity,
  ImageBackground
} from 'react-native';
import Styles from "./Styles";
import Modal from 'react-native-modal';
import Colors from "../../Styles/Colors";
import Images from '../../Styles/Images';
import Button from '../Button';


const EventInfoPopup = (props: any) => {
  const { open, close, eventData } = props;
  const [reserveEvent, setReserveEvent] = useState<any>(false)

  const maxVisible = 5;
  const visibleAvatars = eventData?.avatars.slice(0, maxVisible);
  const extraCount = eventData?.avatars.length - maxVisible;

  const onSubmit = () => {
    close()
  }
  return (

    <Modal
      // avoidKeyboard={true}
      isVisible={open}
      onBackdropPress={() => close()}
      onSwipeComplete={() => close()}
      swipeDirection="down"
      backdropColor={"rgba(0, 0, 0, 0.7)"}
      propagateSwipe={true}
      style={Styles.modalMainContainer}>
      <View style={Styles.modalContainer}>

        <View style={Styles.line} />

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={Styles.scrollContent}>

            <ImageBackground source={Images.eventPic1} style={Styles.mainHeaderImage} imageStyle={Styles.borderStyle}>
              <View style={Styles.imageWrapper} />
            </ImageBackground>
            <View style={Styles.inviteContainer}>
              <View style={Styles.inviteWrapper}>

                <View style={Styles.avatarContainer}>
                  {visibleAvatars.map((avatar: any, index: any) => {
                    const isLast = index === maxVisible - 1 && extraCount > 0;
                    return isLast ? (
                      <View key={index} style={[Styles.extraCircle]}>
                        <Text style={Styles.moreText}>{`+${extraCount}`}</Text>
                      </View>
                    ) : (
                      <Image key={index} source={avatar.icon} style={Styles.avatar} />
                    );
                  })}
                </View>

                <TouchableOpacity style={Styles.inviteButton}>
                  <Text style={Styles.inviteText}>{`Invite`}</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={Styles.mainWrapper}>
              <Text style={Styles.titleText}>{`${eventData?.title}`}</Text>

              {/* Ticket Price */}
              <View style={Styles.eventListContaier}>
                <View style={Styles.eventLeftWrap}>
                  <Image source={Images.currency} style={Styles.eventIcon} />
                  <View style={Styles.eventDataWrap}>
                    <Text style={Styles.priceText}>
                      <Text style={Styles.priceText}>{`$20 `}</Text>
                      <Text style={Styles.ticketText}>{`/ticket`}</Text>
                    </Text>
                    <Text style={Styles.descriptionText}>{`Price (You can only pay on-site)`}</Text>
                  </View>
                </View>
              </View>

              {/* Event Date */}
              <View style={Styles.eventListContaier}>
                <View style={Styles.eventLeftWrap}>
                  <Image source={Images.eventDate} style={Styles.eventIcon} />
                  <View style={Styles.eventDataWrap}>
                    <Text style={Styles.eventTitle}>{`14 December, 2021`}</Text>
                    <Text style={Styles.descriptionText}>{`Tuesday, @ 4:00PM - 6:00PM `}</Text>
                  </View>
                </View>
              </View>

              {/* Event Location Distance */}
              <View style={Styles.eventListContaier}>
                <View style={Styles.eventLeftWrap}>
                  <Image source={Images.distancePin} style={Styles.eventIcon} />
                  <View style={Styles.eventDataWrap}>
                    <Text style={Styles.eventTitle}>{`Gala Center, 36 Street`}</Text>
                    <Text style={Styles.descriptionText}>{`USA, California`}</Text>
                  </View>
                </View>
                <TouchableOpacity style={Styles.mapButton}>
                  <Text style={Styles.mapText}>{`Map View`}</Text>
                </TouchableOpacity>
              </View>

              {/* Organizer Details */}
              <TouchableOpacity style={Styles.organizeContaier}>
                <Image source={Images.user7} style={Styles.organizerIcon} />
                <View style={Styles.organizeWrap}>
                  <Text style={Styles.organizeText}>{`Organizer`}</Text>
                  <Text style={Styles.organizerName}>
                    <Text style={Styles.organizerName}>{`Gwen Stacy, `}</Text>
                    <Text style={Styles.ticketText}>{`24`}</Text>
                  </Text>
                </View>
              </TouchableOpacity>


              {/* Divider */}
              <View style={Styles.divider} />

              <Text style={Styles.aboutTitle}>{`About Event`}</Text>

              <Text style={Styles.aboutDescription}>{`Celina Delaware`}</Text>
              <Text style={Styles.aboutDescription}>{`You will have everything, Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development to fill empty.`}</Text>

            </View>

          </View>
        </ScrollView>

        {
          reserveEvent == true ? (
            <Button nextScreen={() => { onSubmit() }} buttonName={"Reservation Confirmed!"} buttonStyle={Styles.confirmButton} titleStyle={Styles.reserveText} />
          ) : (
            <Button nextScreen={() => { setReserveEvent(true) }} buttonName={"RSVP"} buttonStyle={Styles.reserveButton} titleStyle={Styles.reserveText} />
          )
        }

      </View>
    </Modal>

  )
}

export default EventInfoPopup;