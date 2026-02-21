import React, { useState } from "react";
import {
  TouchableOpacity,
  Text,
  View,
  Image,
} from 'react-native';
import Styles from "./Styles";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Colors from "../../Styles/Colors";

const OtpCode = (props: any) => {
  const { error, setOTP } = props;
  const [value, setValue] = useState("")

  const CELL_COUNT = 5
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT })
  const [props1, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  })

  const onChange = (val: any) => {
    setOTP(val)
    setValue(val)
  }
  return (
    <View style={Styles.headerContainer}>
      <CodeField
        ref={ref}
        {...props}
        value={value}
        onChangeText={(inputValue: any) => onChange(inputValue)}
        cellCount={CELL_COUNT}
        rootStyle={Styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({ index, symbol, isFocused }: any) => (
          <View
            // Make sure that you pass onLayout={getCellOnLayoutHandler(index)} prop to root component of "Cell"
            onLayout={getCellOnLayoutHandler(index)}
            key={index}
            style={[Styles.cellRoot, isFocused && Styles.focusCell, {
              backgroundColor: Colors.White,
              borderColor: error == true ? Colors.Red : isFocused ? Colors.Nero : Colors.PastelBlue
            }]}>
            <Text style={[Styles.cellText, {
              color:  Colors.DarkNero
            }]}>
              {symbol || (isFocused ? <Cursor /> : '')}
            </Text>
          </View>
        )}
      />
    </View>


  )
}

export default OtpCode;