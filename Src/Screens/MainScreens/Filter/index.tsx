import React, { useState, useRef } from 'react';
import {
  StatusBar,
  View,
  Image,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';
import Ionic from 'react-native-vector-icons/Ionicons';
import Styles from './Styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '../../../Styles/Colors';
import Images from '../../../Styles/Images';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import StateCountryInput from '../../../Components/StateCountryInput';

const widthScreen = Dimensions.get('window').width;

const SEXUALITY_DATA = [
  {
    id: '1',
    sex: `Straight`
  },
  {
    id: '2',
    sex: `Gay`
  },
  {
    id: '3',
    sex: `Lesbian`
  },
  {
    id: '4',
    sex: `Queer`
  },
  {
    id: '5',
    sex: `Bisexual`
  },
]

const ETHNICITY_DATA = [
  {
    id: '1',
    name: `Middle Eastern`
  },
  {
    id: '2',
    name: `North African`
  },
  {
    id: '3',
    name: `Caucasian`
  },
  {
    id: '4',
    name: `Afghani`
  },
  {
    id: '5',
    name: `Persian`
  },
  {
    id: '6',
    name: `Hispanic/Latinx`
  },
  {
    id: '7',
    name: `White`
  },
  {
    id: '8',
    name: `Black/African`
  },
  {
    id: '9',
    name: `African American`
  },
]

const FilterScreen = (props: any) => {
  const { navigation } = props;
  let locationRef = useRef<any>(null);
  const [location, setLocation] = useState<any>(3);
  const [ageRange, setAgeRange] = useState<any>([18, 31]);
  const [sexuality, setSexuality] = useState<any>(null);
  const [ethnicity, setEthnicity] = useState<any>(null);

  const selectSex = (data: any) => {
    if (data?.sex == sexuality) {
      setSexuality(null)
    }
    else {
      setSexuality(data?.sex)
    }
  }

  const selectEthnicity = (data: any) => {
    if (data?.name == ethnicity) {
      setEthnicity(null)
    }
    else {
      setEthnicity(data?.sex)
    }
  }

  const resetFilter = () => {
    setLocation(3)
    setAgeRange([18, 31])
    setSexuality(null)
    setEthnicity(null)
  }

  const onApplyFilter = () => {
    navigation.goBack()
  }

  return (
    <SafeAreaView style={Styles.safeAreaContainer} edges={['left', 'right', 'top']}>
      <StatusBar barStyle={'dark-content'} />
      <View style={Styles.mainContainer}>
        <View style={Styles.backgroundWrapper}>

          <View style={Styles.headerContainer}>
            <TouchableOpacity onPress={() => { navigation.goBack() }} style={Styles.closeWrap}>
              <Ionic name={"close"} size={26} color={Colors.BlueGray} />
            </TouchableOpacity>
            <Text style={Styles.screenTitle}>{`Filter`}</Text>
            <View style={Styles.empty} />
          </View>

          <View style={Styles.cardMainContainer}>
            {/* Main Filter Data  */}

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={Styles.scrollContent}>

                {/* Country, State Input */}
                <StateCountryInput locationRef={locationRef} />

                <View style={Styles.line} />

                {/* Location Range */}
                <View style={Styles.contentContainer}>
                  <Text style={Styles.contentTitle}>{`Location Range`}</Text>
                  <Text style={Styles.milesText}>{`${location} miles`}</Text>
                </View>
                <View style={Styles.sliderRow}>
                  <MultiSlider
                    values={[location]}
                    min={1}
                    max={30}
                    step={1}
                    sliderLength={widthScreen / 1.18}
                    onValuesChange={(values) => { setLocation(values[0]) }}
                    selectedStyle={Styles.selectedTrack}
                    unselectedStyle={Styles.unselectedTrack}
                    trackStyle={Styles.track}
                    markerStyle={Styles.marker}
                  />
                </View>

                <View style={Styles.line} />

                {/* Sexuality */}
                <View style={Styles.listContainer}>
                  <Text style={Styles.contentTitle}>{`Sexuality`}</Text>
                </View>
                <ScrollView
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  style={Styles.suggestContainer}>

                  {
                    SEXUALITY_DATA?.map((item, keyID) => (
                      <TouchableOpacity key={keyID} onPress={() => { selectSex(item) }}
                        style={item?.sex == sexuality ? Styles.listSelectWrap : Styles.listTabWrap}>
                        <Text style={item?.sex == sexuality ? Styles.listSelectText : Styles.listTabText}>{item?.sex}</Text>
                      </TouchableOpacity>
                    ))
                  }
                </ScrollView>

                <View style={Styles.line} />

                {/* Age Range */}
                <View style={Styles.contentContainer}>
                  <Text style={Styles.contentTitle}>{`Age Range`}</Text>
                  <Text style={Styles.milesText}>{ageRange[0]} - {ageRange[1]}</Text>
                </View>
                <View style={Styles.sliderRow}>
                  <MultiSlider
                    values={ageRange}
                    min={18}
                    max={70}
                    step={1}
                    sliderLength={widthScreen / 1.18}
                    onValuesChange={(values) => { setAgeRange(values) }}
                    selectedStyle={Styles.selectedTrack}
                    unselectedStyle={Styles.unselectedTrack}
                    trackStyle={Styles.track}
                    markerStyle={Styles.marker}
                  />
                </View>

                <View style={Styles.line} />

                {/* Ethnicity */}
                <View style={Styles.listContainer}>
                  <Text style={Styles.contentTitle}>{`Ethnicity`}</Text>
                </View>
                <View style={Styles.ethnicityContainer}>
                  {
                    ETHNICITY_DATA?.map((item, keyID) => (
                      <TouchableOpacity key={keyID} onPress={() => { selectEthnicity(item) }}
                        style={item?.name == ethnicity ? Styles.ethnicitySelectWrap : Styles.ethnicityTabWrap}>
                        <Text style={item?.name == ethnicity ? Styles.ethnicitySelectText : Styles.ethnicityTabText}>{item?.name}</Text>
                      </TouchableOpacity>
                    ))
                  }
                </View>

                <View style={Styles.buttonWrapper}>

                  <TouchableOpacity onPress={() => { resetFilter() }} style={Styles.resetButton}>
                    <Text style={Styles.resetText}>{`Reset`}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => { onApplyFilter() }} style={Styles.applyButton}>
                    <Text style={Styles.applyText}>{`Apply`}</Text>
                  </TouchableOpacity>

                </View>

              </View>
            </ScrollView>


          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default FilterScreen;