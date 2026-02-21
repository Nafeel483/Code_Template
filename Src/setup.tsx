import React, { useCallback } from 'react';
import { View, LogBox } from 'react-native';
import RootNavigation from "./Navigation/AppNavigation";

LogBox.ignoreAllLogs()

export default function Root() {
 
  return (
    <View style={{ flex: 1 }}>
      <RootNavigation />
    </View>
  );
}
