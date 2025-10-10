import { useState, useEffect, useRef } from 'react';
import { AppState, AppStateStatus, Platform } from 'react-native';
import { 
  saveSession, 
  PomodoroSession, 
  PomodoroSettings, 
  getSettings 
} from '../services/storage';

// Conditionally import native-only modules
let Haptics: any;
let scheduleTimerNotification: any;
let cancelNotification: any;
let cancelAllNotifications: any;

if (Platform.OS !== 'web') {
  Haptics = require('expo-haptics');
  const Notifications = require('../services/notifications');
  scheduleTimerNotification = Notifications.scheduleTimerNotification;
  cancelNotification = Notifications.cancelNotification;
  cancelAllNotifications = Notifications.cancelAllNotifications;
}

export type TimerMode = 'work' | 'break';
export type TimerStatus = 'idle' | 'running' | 'paused';

export const usePomodoro = () => {
  const [mode, setMode] = useState<TimerMode>('work');
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [settings, setSettings] = useState<PomodoroSettings>({
    workDuration: 25,
    breakDuration: 5,
    notificationsEnabled: true,
    soundEnabled: true,
    vibrationEnabled: true,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const notificationIdRef = useRef<string | null>(null);
  const backgroundTimeRef = useRef<number>(Date.now());
  const appState = useRef(AppState.currentState);

  // Load settings on mount
  useEffect(() => {
    loadSettings();
  }, []);

  // Handle app state changes (background/foreground)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        // App has come to the foreground
        if (status === 'running') {
          const timeInBackground = Math.floor((Date.now() - backgroundTimeRef.current) / 1000);
          setTimeLeft((prev: number) => {
            const newTime = prev - timeInBackground;
            return newTime > 0 ? newTime : 0;
          });
        }
      } else if (nextAppState.match(/inactive|background/)) {
        // App is going to background
        backgroundTimeRef.current = Date.now();
      }

      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [status]);

  // Timer logic
  useEffect(() => {
    if (status === 'running' && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev: number) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [status, timeLeft]);

  const loadSettings = async () => {
    const loadedSettings = await getSettings();
    setSettings(loadedSettings);
    setTimeLeft(loadedSettings.workDuration * 60);
  };

  const updateSettings = async (newSettings: PomodoroSettings) => {
    setSettings(newSettings);
    // If timer is idle, update the time left based on current mode
    if (status === 'idle') {
      const duration = mode === 'work' 
        ? newSettings.workDuration 
        : newSettings.breakDuration;
      setTimeLeft(duration * 60);
    }
  };

  const startTimer = async () => {
    if (status === 'idle') {
      // Trigger haptic feedback (not on web)
      if (Platform.OS !== 'web' && settings.vibrationEnabled && Haptics) {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }

      // Schedule notification (not on web)
      if (Platform.OS !== 'web' && settings.notificationsEnabled && scheduleTimerNotification) {
        const notifId = await scheduleTimerNotification(mode, timeLeft);
        notificationIdRef.current = notifId;
      }
    }

    setStatus('running');
    backgroundTimeRef.current = Date.now();
  };

  const pauseTimer = async () => {
    setStatus('paused');
    
    // Cancel scheduled notification (not on web)
    if (Platform.OS !== 'web' && notificationIdRef.current && cancelNotification) {
      await cancelNotification(notificationIdRef.current);
      notificationIdRef.current = null;
    }

    // Trigger haptic feedback (not on web)
    if (Platform.OS !== 'web' && settings.vibrationEnabled && Haptics) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const resumeTimer = async () => {
    await startTimer();
  };

  const resetTimer = async () => {
    setStatus('idle');
    const duration = mode === 'work' ? settings.workDuration : settings.breakDuration;
    setTimeLeft(duration * 60);

    // Cancel any scheduled notifications (not on web)
    if (Platform.OS !== 'web' && notificationIdRef.current && cancelNotification) {
      await cancelNotification(notificationIdRef.current);
      notificationIdRef.current = null;
    }

    // Trigger haptic feedback (not on web)
    if (Platform.OS !== 'web' && settings.vibrationEnabled && Haptics) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const skipTimer = async () => {
    await handleTimerComplete();
  };

  const switchMode = async (newMode: TimerMode) => {
    await resetTimer();
    setMode(newMode);
    const duration = newMode === 'work' ? settings.workDuration : settings.breakDuration;
    setTimeLeft(duration * 60);
  };

  const handleTimerComplete = async () => {
    // Stop the timer
    setStatus('idle');

    // Save session to storage
    const session: PomodoroSession = {
      id: Date.now().toString(),
      type: mode,
      duration: mode === 'work' ? settings.workDuration * 60 : settings.breakDuration * 60,
      completedAt: Date.now(),
      date: new Date().toISOString().split('T')[0],
    };
    
    await saveSession(session);

    // Trigger strong haptic feedback (not on web)
    if (Platform.OS !== 'web' && settings.vibrationEnabled && Haptics) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    // Auto-switch to next mode
    const nextMode = mode === 'work' ? 'break' : 'work';
    setMode(nextMode);
    const duration = nextMode === 'work' ? settings.workDuration : settings.breakDuration;
    setTimeLeft(duration * 60);

    // Cancel old notification and show immediate notification (not on web)
    if (Platform.OS !== 'web' && cancelAllNotifications) {
      await cancelAllNotifications();
    }
    notificationIdRef.current = null;
  };

  return {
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
    updateSettings,
  };
};
