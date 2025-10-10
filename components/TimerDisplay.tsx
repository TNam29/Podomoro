import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { TimerMode, TimerStatus } from '../hooks/usePomodoro';

interface TimerDisplayProps {
  timeLeft: number;
  mode: TimerMode;
  status: TimerStatus;
}

const { width } = Dimensions.get('window');

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, mode, status }: TimerDisplayProps) => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const getModeLabel = (): string => {
    return mode === 'work' ? '🎯 WORK TIME' : '☕ BREAK TIME';
  };

  const getModeColor = (): string => {
    return mode === 'work' ? '#FF6B6B' : '#4ECDC4';
  };

  const getStatusLabel = (): string => {
    if (status === 'running') return 'In Progress';
    if (status === 'paused') return 'Paused';
    return 'Ready';
  };

  const progress = () => {
    const totalTime = mode === 'work' ? 25 * 60 : 5 * 60;
    return ((totalTime - timeLeft) / totalTime) * 100;
  };

  return (
    <View style={styles.container}>
      <View style={styles.modeContainer}>
        <Text style={[styles.modeLabel, { color: getModeColor() }]}>
          {getModeLabel()}
        </Text>
        <Text style={styles.statusLabel}>{getStatusLabel()}</Text>
      </View>

      <View style={[styles.timerCircle, { borderColor: getModeColor() }]}>
        <View style={styles.timerInner}>
          <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        </View>
        
        {/* Progress indicator */}
        <View style={styles.progressContainer}>
          <View 
            style={[
              styles.progressBar, 
              { 
                width: `${progress()}%`,
                backgroundColor: getModeColor()
              }
            ]} 
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  modeContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  modeLabel: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: 2,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  timerCircle: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: (width * 0.7) / 2,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  timerInner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#2C3E50',
    fontVariant: ['tabular-nums'],
  },
  progressContainer: {
    position: 'absolute',
    bottom: 20,
    width: '70%',
    height: 6,
    backgroundColor: '#E8E8E8',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
});
