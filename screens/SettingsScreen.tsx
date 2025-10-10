import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Alert,
} from 'react-native';
import { PomodoroSettings, saveSettings, getSettings, clearAllSessions } from '../services/storage';

interface SettingsScreenProps {
  onSettingsChange: (settings: PomodoroSettings) => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onSettingsChange }: SettingsScreenProps) => {
  const [settings, setSettings] = useState<PomodoroSettings>({
    workDuration: 25,
    breakDuration: 5,
    notificationsEnabled: true,
    soundEnabled: true,
    vibrationEnabled: true,
  });

  const [workInput, setWorkInput] = useState('25');
  const [breakInput, setBreakInput] = useState('5');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const loadedSettings = await getSettings();
    setSettings(loadedSettings);
    setWorkInput(loadedSettings.workDuration.toString());
    setBreakInput(loadedSettings.breakDuration.toString());
  };

  const handleSave = async () => {
    const workDuration = parseInt(workInput);
    const breakDuration = parseInt(breakInput);

    if (isNaN(workDuration) || workDuration < 1 || workDuration > 60) {
      Alert.alert('Invalid Input', 'Work duration must be between 1 and 60 minutes');
      return;
    }

    if (isNaN(breakDuration) || breakDuration < 1 || breakDuration > 30) {
      Alert.alert('Invalid Input', 'Break duration must be between 1 and 30 minutes');
      return;
    }

    const newSettings = {
      ...settings,
      workDuration,
      breakDuration,
    };

    await saveSettings(newSettings);
    setSettings(newSettings);
    onSettingsChange(newSettings);
    Alert.alert('Success', 'Settings saved successfully!');
  };

  const handleToggle = async (key: keyof PomodoroSettings, value: boolean) => {
    const newSettings = {
      ...settings,
      [key]: value,
    };
    setSettings(newSettings);
    await saveSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all session history? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearAllSessions();
            Alert.alert('Success', 'History cleared successfully!');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⏱️ Timer Duration</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Work Duration (minutes)</Text>
          <TextInput
            style={styles.input}
            value={workInput}
            onChangeText={setWorkInput}
            keyboardType="number-pad"
            maxLength={2}
            placeholder="25"
          />
          <Text style={styles.inputHint}>Recommended: 25 minutes</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Break Duration (minutes)</Text>
          <TextInput
            style={styles.input}
            value={breakInput}
            onChangeText={setBreakInput}
            keyboardType="number-pad"
            maxLength={2}
            placeholder="5"
          />
          <Text style={styles.inputHint}>Recommended: 5 minutes</Text>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>💾 Save Duration Settings</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔔 Notifications</Text>
        
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Enable Notifications</Text>
            <Text style={styles.settingDescription}>
              Get notified when sessions complete
            </Text>
          </View>
          <Switch
            value={settings.notificationsEnabled}
            onValueChange={(value: boolean) => handleToggle('notificationsEnabled', value)}
            trackColor={{ false: '#D1D5DB', true: '#34D399' }}
            thumbColor={settings.notificationsEnabled ? '#fff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Sound</Text>
            <Text style={styles.settingDescription}>
              Play sound with notifications
            </Text>
          </View>
          <Switch
            value={settings.soundEnabled}
            onValueChange={(value: boolean) => handleToggle('soundEnabled', value)}
            trackColor={{ false: '#D1D5DB', true: '#34D399' }}
            thumbColor={settings.soundEnabled ? '#fff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingLabel}>Vibration</Text>
            <Text style={styles.settingDescription}>
              Haptic feedback for actions
            </Text>
          </View>
          <Switch
            value={settings.vibrationEnabled}
            onValueChange={(value: boolean) => handleToggle('vibrationEnabled', value)}
            trackColor={{ false: '#D1D5DB', true: '#34D399' }}
            thumbColor={settings.vibrationEnabled ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🗑️ Data Management</Text>
        
        <TouchableOpacity 
          style={styles.dangerButton} 
          onPress={handleClearHistory}
        >
          <Text style={styles.dangerButtonText}>Clear All History</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Task Timer v1.0.0</Text>
        <Text style={styles.footerText}>Pomodoro Technique Timer</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 16,
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#2C3E50',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
  },
  inputHint: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
  saveButton: {
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 13,
    color: '#6B7280',
  },
  dangerButton: {
    backgroundColor: '#FEE2E2',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  dangerButtonText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    padding: 32,
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 4,
  },
});
