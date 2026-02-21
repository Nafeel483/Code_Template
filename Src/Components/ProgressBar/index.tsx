import React from 'react';
import { View } from 'react-native';
import Styles from './Styles';
import Colors from '../../Styles/Colors';

type Props = {
  totalSegments: number;
  filledSegments: number;
  segmentColor?: string;
  filledColor?: string;
  segmentHeight?: number;
};

const SegmentedProgressBar: React.FC<Props> = ({
  totalSegments,
  filledSegments,
  segmentColor = Colors.IceBlue,
  filledColor = Colors.Purple,
  segmentHeight = 10,
}) => {
  const segments = Array.from({ length: totalSegments });

  return (
    <View style={Styles.container}>
      {segments.map((_, index) => (
        <View
          key={index}
          style={[
            Styles.segment,
            {
              backgroundColor: index < filledSegments ? filledColor : segmentColor,
              // marginRight: index !== totalSegments - 1 ? segmentSpacing : 0,
              height: segmentHeight,
            },
          ]}
        />
      ))}
    </View>
  );
};


export default SegmentedProgressBar;
