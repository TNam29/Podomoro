import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { getSessions, getTodayStats, PomodoroSession } from '../services/storage';

export const HistoryScreen = () => {
  const [sessions, setSessions] = useState<PomodoroSession[]>([]);
  const [todayStats, setTodayStats] = useState({
    totalSessions: 0,
    workSessions: 0,
    breakSessions: 0,
    totalWorkTime: 0,
    totalBreakTime: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const allSessions = await getSessions();
    const stats = await getTodayStats();
    setSessions(allSessions.reverse().slice(0, 50)); // Show last 50 sessions
    setTodayStats(stats);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins}m`;
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    if (dateString === today) return 'Today';
    if (dateString === yesterday) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Today's Stats */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>📊 Today's Statistics</Text>
        
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{todayStats.workSessions}</Text>
            <Text style={styles.statLabel}>Work Sessions</Text>
          </View>
          
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{todayStats.breakSessions}</Text>
            <Text style={styles.statLabel}>Break Sessions</Text>
          </View>
          
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {Math.floor(todayStats.totalWorkTime / 60)}
            </Text>
            <Text style={styles.statLabel}>Work Minutes</Text>
          </View>
          
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {Math.floor(todayStats.totalBreakTime / 60)}
            </Text>
            <Text style={styles.statLabel}>Break Minutes</Text>
          </View>
        </View>
      </View>

      {/* Session History */}
      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>📝 Recent Sessions</Text>
        
        {sessions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No sessions yet</Text>
            <Text style={styles.emptySubtext}>
              Complete your first Pomodoro session to see it here!
            </Text>
          </View>
        ) : (
          sessions.map((session: PomodoroSession, index: number) => (
            <View key={session.id} style={styles.sessionCard}>
              <View style={[
                styles.sessionIndicator,
                { backgroundColor: session.type === 'work' ? '#FF6B6B' : '#4ECDC4' }
              ]} />
              
              <View style={styles.sessionContent}>
                <View style={styles.sessionHeader}>
                  <Text style={styles.sessionType}>
                    {session.type === 'work' ? '🎯 Work Session' : '☕ Break Session'}
                  </Text>
                  <Text style={styles.sessionDuration}>
                    {formatDuration(session.duration)}
                  </Text>
                </View>
                
                <View style={styles.sessionFooter}>
                  <Text style={styles.sessionDate}>
                    {formatDate(session.date)}
                  </Text>
                  <Text style={styles.sessionTime}>
                    {formatTime(session.completedAt)}
                  </Text>
                </View>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  statsCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#2C3E50',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statItem: {
    width: '50%',
    alignItems: 'center',
    marginBottom: 16,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 4,
  },
  historySection: {
    padding: 16,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2C3E50',
  },
  sessionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sessionIndicator: {
    width: 4,
  },
  sessionContent: {
    flex: 1,
    padding: 16,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sessionType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  sessionDuration: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7F8C8D',
  },
  sessionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sessionDate: {
    fontSize: 13,
    color: '#95A5A6',
  },
  sessionTime: {
    fontSize: 13,
    color: '#95A5A6',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#95A5A6',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#BDC3C7',
    textAlign: 'center',
  },
});
