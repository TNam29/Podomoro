import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { TimerStatus, TimerMode } from '../hooks/usePomodoro';

interface TimerControlsProps {
  status: TimerStatus;
  mode: TimerMode;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onSkip: () => void;
  onSwitchMode: (mode: TimerMode) => void;
}

export const TimerControls: React.FC<TimerControlsProps> = ({
  status,
  mode,
  onStart,
  onPause,
  onResume,
  onReset,
  onSkip,
  onSwitchMode,
}: TimerControlsProps) => {
  const getPrimaryButtonConfig = () => {
    if (status === 'idle') {
      return { label: 'START', onPress: onStart, color: '#4CAF50' };
    }
    if (status === 'running') {
      return { label: 'PAUSE', onPress: onPause, color: '#FF9800' };
    }
    return { label: 'RESUME', onPress: onResume, color: '#4CAF50' };
  };

  const primaryButton = getPrimaryButtonConfig();
  
  // Debug logging
  console.log('TimerControls rendering:', { status, mode, primaryButton });

  return (
    <View style={{
      padding: 20,
      backgroundColor: '#FFFFFF',
      width: '100%',
      minHeight: 250,
    }}>
      {/* Primary Control Button */}
      <TouchableOpacity
        style={{
          width: '100%',
          height: 60,
          borderRadius: 30,
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 20,
          backgroundColor: primaryButton.color,
        }}
        onPress={() => {
          console.log('Primary button pressed:', primaryButton.label);
          primaryButton.onPress();
        }}
        activeOpacity={0.85}
      >
        <Text style={{
          color: '#FFFFFF',
          fontSize: 20,
          fontWeight: 'bold',
          letterSpacing: 2,
        }}>
          {primaryButton.label}
        </Text>
      </TouchableOpacity>

      {/* Secondary Controls */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
        width: '100%',
      }}>
        <TouchableOpacity
          style={{
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderRadius: 20,
            backgroundColor: '#F5F5F5',
            borderWidth: 1,
            borderColor: '#E0E0E0',
          }}
          onPress={() => {
            console.log('Reset button pressed');
            onReset();
          }}
          activeOpacity={0.75}
        >
          <Text style={{
            color: '#666',
            fontSize: 14,
            fontWeight: '600',
          }}>
            ↺ RESET
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderRadius: 20,
            backgroundColor: '#F5F5F5',
            borderWidth: 1,
            borderColor: '#E0E0E0',
          }}
          onPress={() => {
            console.log('Skip button pressed');
            onSkip();
          }}
          activeOpacity={0.75}
        >
          <Text style={{
            color: '#666',
            fontSize: 14,
            fontWeight: '600',
          }}>
            ⏭ SKIP
          </Text>
        </TouchableOpacity>
      </View>

      {/* Mode Toggle */}
      <View style={{
        flexDirection: 'row',
        borderRadius: 25,
        backgroundColor: '#F5F5F5',
        padding: 4,
        marginTop: 10,
        width: '100%',
      }}>
        <TouchableOpacity
          style={{
            flex: 1,
            paddingVertical: 12,
            borderRadius: 21,
            alignItems: 'center',
            backgroundColor: mode === 'work' ? '#FF6B6B' : 'transparent',
          }}
          onPress={() => {
            console.log('Switch to Work mode');
            onSwitchMode('work');
          }}
          activeOpacity={0.7}
        >
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: mode === 'work' ? '#FFFFFF' : '#666',
          }}>
            🎯 Work
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            flex: 1,
            paddingVertical: 12,
            borderRadius: 21,
            alignItems: 'center',
            backgroundColor: mode === 'break' ? '#4ECDC4' : 'transparent',
          }}
          onPress={() => {
            console.log('Switch to Break mode');
            onSwitchMode('break');
          }}
          activeOpacity={0.7}
        >
          <Text style={{
            fontSize: 16,
            fontWeight: '600',
            color: mode === 'break' ? '#FFFFFF' : '#666',
          }}>
            ☕ Break
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
