import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { TimerScreen } from './screens/TimerScreen';
import { StatisticsScreen } from './screens/StatisticsScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { PomodoroSettings, getSettings } from './services/storage';

const Tab = createBottomTabNavigator();

// Custom Tab Bar Icons
const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => {
  const getIcon = () => {
    switch (name) {
      case 'Timer':
        return '⏱️';
      case 'Statistics':
        return '📊';
      case 'History':
        return '📝';
      case 'Settings':
        return '⚙️';
      default:
        return '•';
    }
  };

  return (
    <View style={styles.tabIconContainer}>
      <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>
        {getIcon()}
      </Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>
        {name}
      </Text>
    </View>
  );
};

export default function App() {
  const [settings, setSettings] = useState<PomodoroSettings>({
    workDuration: 25,
    breakDuration: 5,
    notificationsEnabled: true,
    soundEnabled: true,
    vibrationEnabled: true,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const loadedSettings = await getSettings();
    setSettings(loadedSettings);
  };

  const handleSettingsChange = (newSettings: PomodoroSettings) => {
    setSettings(newSettings);
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#fff',
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: '#F0F0F0',
          },
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
            color: '#2C3E50',
          },
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#F0F0F0',
            height: 70,
            paddingBottom: 10,
            paddingTop: 10,
          },
          tabBarShowLabel: false,
          tabBarActiveTintColor: '#FF6B6B',
          tabBarInactiveTintColor: '#95A5A6',
        }}
      >
        <Tab.Screen
          name="Timer"
          component={TimerScreen}
          options={{
            title: '🎯 Task Timer',
            tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon name="Timer" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Statistics"
          component={StatisticsScreen}
          options={{
            title: '📊 Statistics',
            tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon name="Statistics" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{
            title: '📝 History',
            tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon name="History" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="Settings"
          options={{
            title: '⚙️ Settings',
            tabBarIcon: ({ focused }: { focused: boolean }) => <TabIcon name="Settings" focused={focused} />,
          }}
        >
          {() => <SettingsScreen onSettingsChange={handleSettingsChange} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  tabIconFocused: {
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    fontSize: 11,
    color: '#95A5A6',
  },
  tabLabelFocused: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
});
