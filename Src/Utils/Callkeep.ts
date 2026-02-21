import RNCallKeep from 'react-native-callkeep';

const options: any = {
  ios: {
    appName: 'MyApp',
  },
  android: {
    alertTitle: 'Permissions required',
    alertDescription: 'This app needs access to your phone accounts',
    cancelButton: 'Cancel',
    okButton: 'OK',
    foregroundService: {
      channelId: 'com.myapp.calls',
      channelName: 'Calls',
      notificationTitle: 'Calling...',
      notificationIcon: 'ic_launcher',
    },
  },
};

export async function setupCallKeep() {
  try {
    await RNCallKeep.setup(options);
    RNCallKeep.setAvailable(true);
  } catch (err) {
    console.error('CallKeep setup error', err);
  }
}
