import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import { TimerDisplay } from '../components/TimerDisplay';
import { TimerControls } from '../components/TimerControls';
import { usePomodoro } from '../hooks/usePomodoro';

// Conditionally import native-only modules
let activateKeepAwakeAsync: any;
let deactivateKeepAwake: any;
let registerForPushNotificationsAsync: any;

if (Platform.OS !== 'web') {
  const KeepAwake = require('expo-keep-awake');
  activateKeepAwakeAsync = KeepAwake.activateKeepAwakeAsync;
  deactivateKeepAwake = KeepAwake.deactivateKeepAwake;
  const Notifications = require('../services/notifications');
  registerForPushNotificationsAsync = Notifications.registerForPushNotificationsAsync;
}

export const TimerScreen = () => {
  const {
    mode,
    status,
    timeLeft,
    settings,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    skipTimer,
    switchMode,
  } = usePomodoro();

  useEffect(() => {
    // Request notification permissions on mount (not on web)
    if (Platform.OS !== 'web' && registerForPushNotificationsAsync) {
      registerForPushNotificationsAsync();
    }
  }, []);

  useEffect(() => {
    // Keep screen awake when timer is running (not on web)
    if (Platform.OS !== 'web') {
      if (status === 'running' && activateKeepAwakeAsync) {
        activateKeepAwakeAsync();
      } else if (deactivateKeepAwake) {
        deactivateKeepAwake();
      }

      return () => {
        if (deactivateKeepAwake) {
          deactivateKeepAwake();
        }
      };
    }
  }, [status]);

  console.log('TimerScreen rendering:', { mode, status, timeLeft });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.content}>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <TimerDisplay 
            timeLeft={timeLeft}
            mode={mode}
            status={status}
          />
        </View>

        <View style={{ paddingBottom: 20 }}>
          <TimerControls
            status={status}
            mode={mode}
            onStart={startTimer}
            onPause={pauseTimer}
            onResume={resumeTimer}
            onReset={resetTimer}
            onSkip={skipTimer}
            onSwitchMode={switchMode}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    flex: 1,
    paddingTop: Platform.OS === 'web' ? 0 : (Platform.OS === 'ios' ? 40 : 20),
  },
});
