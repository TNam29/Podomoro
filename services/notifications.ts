import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Request permissions
export const registerForPushNotificationsAsync = async (): Promise<boolean> => {
  let granted = false;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('pomodoro', {
      name: 'Pomodoro Timer',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      console.log('Failed to get push token for push notification!');
      return false;
    }
    granted = true;
  } else {
    console.log('Must use physical device for Push Notifications');
  }

  return granted;
};

// Schedule notification
export const scheduleTimerNotification = async (
  type: 'work' | 'break',
  seconds: number
): Promise<string> => {
  const title = type === 'work' ? '🎉 Work session completed!' : '✅ Break time is over!';
  const body = type === 'work' 
    ? 'Great job! Time for a well-deserved break.' 
    : 'Break is over. Ready to focus again?';

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: true,
      priority: Notifications.AndroidNotificationPriority.HIGH,
      vibrate: [0, 250, 250, 250],
    },
    trigger: {
      seconds,
      channelId: 'pomodoro',
    },
  });

  return notificationId;
};

// Cancel notification
export const cancelNotification = async (notificationId: string): Promise<void> => {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
};

// Cancel all notifications
export const cancelAllNotifications = async (): Promise<void> => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};

// Show immediate notification (for testing)
export const showImmediateNotification = async (type: 'work' | 'break'): Promise<void> => {
  const title = type === 'work' ? '🎉 Work session completed!' : '✅ Break time is over!';
  const body = type === 'work' 
    ? 'Great job! Time for a well-deserved break.' 
    : 'Break is over. Ready to focus again?';

  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: true,
      priority: Notifications.AndroidNotificationPriority.HIGH,
    },
    trigger: null,
  });
};
