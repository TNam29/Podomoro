import AsyncStorage from '@react-native-async-storage/async-storage';

export interface PomodoroSession {
  id: string;
  type: 'work' | 'break';
  duration: number; // in seconds
  completedAt: number; // timestamp
  date: string; // YYYY-MM-DD format
}

export interface PomodoroSettings {
  workDuration: number; // in minutes
  breakDuration: number; // in minutes
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
}

const STORAGE_KEYS = {
  SESSIONS: '@pomodoro_sessions',
  SETTINGS: '@pomodoro_settings',
};

const DEFAULT_SETTINGS: PomodoroSettings = {
  workDuration: 25,
  breakDuration: 5,
  notificationsEnabled: true,
  soundEnabled: true,
  vibrationEnabled: true,
};

// Session Management
export const saveSession = async (session: PomodoroSession): Promise<void> => {
  try {
    const existingSessions = await getSessions();
    const updatedSessions = [...existingSessions, session];
    await AsyncStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(updatedSessions));
  } catch (error) {
    console.error('Error saving session:', error);
    throw error;
  }
};

export const getSessions = async (): Promise<PomodoroSession[]> => {
  try {
    const sessionsJson = await AsyncStorage.getItem(STORAGE_KEYS.SESSIONS);
    return sessionsJson ? JSON.parse(sessionsJson) : [];
  } catch (error) {
    console.error('Error getting sessions:', error);
    return [];
  }
};

export const getSessionsByDate = async (date: string): Promise<PomodoroSession[]> => {
  try {
    const allSessions = await getSessions();
    return allSessions.filter(session => session.date === date);
  } catch (error) {
    console.error('Error getting sessions by date:', error);
    return [];
  }
};

export const getSessionsInRange = async (startDate: string, endDate: string): Promise<PomodoroSession[]> => {
  try {
    const allSessions = await getSessions();
    return allSessions.filter(session => 
      session.date >= startDate && session.date <= endDate
    );
  } catch (error) {
    console.error('Error getting sessions in range:', error);
    return [];
  }
};

export const clearAllSessions = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.SESSIONS);
  } catch (error) {
    console.error('Error clearing sessions:', error);
    throw error;
  }
};

// Settings Management
export const saveSettings = async (settings: PomodoroSettings): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
    throw error;
  }
};

export const getSettings = async (): Promise<PomodoroSettings> => {
  try {
    const settingsJson = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
    return settingsJson ? JSON.parse(settingsJson) : DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Error getting settings:', error);
    return DEFAULT_SETTINGS;
  }
};

// Statistics helpers
export const getTodayStats = async () => {
  const today = new Date().toISOString().split('T')[0];
  const sessions = await getSessionsByDate(today);
  
  const workSessions = sessions.filter(s => s.type === 'work');
  const breakSessions = sessions.filter(s => s.type === 'break');
  
  return {
    totalSessions: sessions.length,
    workSessions: workSessions.length,
    breakSessions: breakSessions.length,
    totalWorkTime: workSessions.reduce((sum, s) => sum + s.duration, 0),
    totalBreakTime: breakSessions.reduce((sum, s) => sum + s.duration, 0),
  };
};

export const getWeeklyStats = async () => {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);
  
  const sessions = await getSessionsInRange(
    startOfWeek.toISOString().split('T')[0],
    endOfWeek.toISOString().split('T')[0]
  );
  
  // Group by day
  const dailyStats: { [key: string]: number } = {};
  sessions.forEach(session => {
    if (session.type === 'work') {
      dailyStats[session.date] = (dailyStats[session.date] || 0) + 1;
    }
  });
  
  return dailyStats;
};
