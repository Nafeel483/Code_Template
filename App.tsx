
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Root from "./Src/setup";
import 'react-native-get-random-values';


const App = (props: any) => {

  return (
    <SafeAreaProvider>
      <Root />
    </SafeAreaProvider>
  );
};
export default App;