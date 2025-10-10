import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { getWeeklyStats, getTodayStats } from '../services/storage';

const { width } = Dimensions.get('window');

export const StatisticsScreen = () => {
  const [weeklyData, setWeeklyData] = useState<{ [key: string]: number }>({});
  const [todayStats, setTodayStats] = useState({
    totalSessions: 0,
    workSessions: 0,
    breakSessions: 0,
    totalWorkTime: 0,
    totalBreakTime: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const weekly = await getWeeklyStats();
    const today = await getTodayStats();
    setWeeklyData(weekly);
    setTodayStats(today);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadStats();
    setRefreshing(false);
  };

  const getChartData = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const data = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      data.push(weeklyData[dateStr] || 0);
    }

    return {
      labels: days,
      datasets: [
        {
          data,
          color: (opacity = 1) => `rgba(255, 107, 107, ${opacity})`,
          strokeWidth: 2,
        },
      ],
    };
  };

  const chartConfig = {
    backgroundColor: '#fff',
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(255, 107, 107, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(44, 62, 80, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#FF6B6B',
    },
  };

  const totalWorkHours = Math.floor(todayStats.totalWorkTime / 3600);
  const totalWorkMins = Math.floor((todayStats.totalWorkTime % 3600) / 60);
  const productivity = todayStats.workSessions > 0 
    ? ((todayStats.totalWorkTime / (todayStats.totalWorkTime + todayStats.totalBreakTime)) * 100).toFixed(0)
    : 0;

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Today Overview */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📈 Today's Overview</Text>
        
        <View style={styles.overviewGrid}>
          <View style={[styles.overviewCard, { backgroundColor: '#FFF5F5' }]}>
            <Text style={styles.overviewValue}>{todayStats.workSessions}</Text>
            <Text style={styles.overviewLabel}>🎯 Work Sessions</Text>
          </View>

          <View style={[styles.overviewCard, { backgroundColor: '#F0FDFF' }]}>
            <Text style={styles.overviewValue}>{todayStats.breakSessions}</Text>
            <Text style={styles.overviewLabel}>☕ Break Sessions</Text>
          </View>

          <View style={[styles.overviewCard, { backgroundColor: '#FFF9E5' }]}>
            <Text style={styles.overviewValue}>
              {totalWorkHours > 0 ? `${totalWorkHours}h ${totalWorkMins}m` : `${totalWorkMins}m`}
            </Text>
            <Text style={styles.overviewLabel}>⏱️ Total Time</Text>
          </View>

          <View style={[styles.overviewCard, { backgroundColor: '#F5F0FF' }]}>
            <Text style={styles.overviewValue}>{productivity}%</Text>
            <Text style={styles.overviewLabel}>💪 Productivity</Text>
          </View>
        </View>
      </View>

      {/* Weekly Chart */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Weekly Activity</Text>
        <Text style={styles.chartSubtitle}>Work sessions completed per day</Text>
        
        <View style={styles.chartContainer}>
          <LineChart
            data={getChartData()}
            width={width - 64}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        </View>
      </View>

      {/* Insights */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💡 Insights</Text>
        
        {todayStats.workSessions === 0 ? (
          <View style={styles.insightCard}>
            <Text style={styles.insightIcon}>🌟</Text>
            <Text style={styles.insightText}>
              Start your first Pomodoro session today!
            </Text>
          </View>
        ) : todayStats.workSessions >= 8 ? (
          <View style={styles.insightCard}>
            <Text style={styles.insightIcon}>🔥</Text>
            <Text style={styles.insightText}>
              Amazing! You've completed {todayStats.workSessions} work sessions today. Keep up the great work!
            </Text>
          </View>
        ) : todayStats.workSessions >= 4 ? (
          <View style={styles.insightCard}>
            <Text style={styles.insightIcon}>⭐</Text>
            <Text style={styles.insightText}>
              Great progress! You're halfway to 8 Pomodoros. Stay focused!
            </Text>
          </View>
        ) : (
          <View style={styles.insightCard}>
            <Text style={styles.insightIcon}>💪</Text>
            <Text style={styles.insightText}>
              Good start! Try to complete at least 4 Pomodoros today for maximum productivity.
            </Text>
          </View>
        )}

        {todayStats.totalBreakTime === 0 && todayStats.workSessions > 0 && (
          <View style={[styles.insightCard, { marginTop: 12 }]}>
            <Text style={styles.insightIcon}>🧘</Text>
            <Text style={styles.insightText}>
              Remember to take breaks! They're essential for maintaining focus.
            </Text>
          </View>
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
  chartSubtitle: {
    fontSize: 13,
    color: '#7F8C8D',
    marginBottom: 16,
  },
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  overviewCard: {
    width: '50%',
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 6,
  },
  overviewValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  overviewLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  chartContainer: {
    alignItems: 'center',
    overflow: 'hidden',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  insightIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: '#2C3E50',
    lineHeight: 20,
  },
});
