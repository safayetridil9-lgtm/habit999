import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HabitContext } from '../context/HabitContext';

const { width } = Dimensions.get('window');

export default function StatsScreen() {
  const { habits } = useContext(HabitContext);

  // Calculate overall stats
  const totalHabits = habits.length;
  const totalCompletions = habits.reduce((sum, habit) => sum + (habit.completedDates?.length || 0), 0);
  const longestStreak = Math.max(...habits.map((h) => h.longestStreak || 0), 0);
  const activeStreaks = habits.filter((h) => h.currentStreak > 0).length;

  const thisMonthDate = new Date();
  const thisMonthCompletions = habits.reduce((sum, habit) => {
    const thisMonth = (habit.completedDates || []).filter((d) => {
      const date = new Date(d);
      return date.getMonth() === thisMonthDate.getMonth() && date.getFullYear() === thisMonthDate.getFullYear();
    });
    return sum + thisMonth.length;
  }, 0);

  const completionRate = totalHabits > 0 ? ((thisMonthCompletions / (totalHabits * 30)) * 100).toFixed(1) : 0;

  const topHabits = [...habits]
    .sort((a, b) => (b.completedDates?.length || 0) - (a.completedDates?.length || 0))
    .slice(0, 5);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0f1419', '#16213e', '#0f1419']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Statistics</Text>
        </View>

        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={habits.length === 0 ? { flex: 1, justifyContent: 'center' } : null}
        >
          {habits.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No Statistics Yet</Text>
              <Text style={styles.emptyDescription}>
                Create and track habits to see your statistics here
              </Text>
            </View>
          ) : (
            <>
              {/* Overall Stats Cards */}
              <View style={styles.statsGrid}>
                <StatCard
                  icon="📊"
                  title="Total Habits"
                  value={totalHabits}
                  subtitle="Active"
                  gradient={['#0ea5e9', '#00b4db']}
                />
                <StatCard
                  icon="✅"
                  title="Total Completions"
                  value={totalCompletions}
                  subtitle="All time"
                  gradient={['#10b981', '#34d399']}
                />
              </View>

              <View style={styles.statsGrid}>
                <StatCard
                  icon="🔥"
                  title="Best Streak"
                  value={longestStreak}
                  subtitle="days"
                  gradient={['#f97316', '#fb923c']}
                />
                <StatCard
                  icon="⚡"
                  title="Active Streaks"
                  value={activeStreaks}
                  subtitle="ongoing"
                  gradient={['#e91e63', '#f06292']}
                />
              </View>

              {/* Completion Rate */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>This Month</Text>
                <LinearGradient
                  colors={['#1e293b', '#0f172a']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.completionCard}
                >
                  <View style={styles.completionHeader}>
                    <Text style={styles.completionLabel}>Completion Rate</Text>
                    <Text style={styles.completionPercent}>{completionRate}%</Text>
                  </View>
                  <View style={styles.progressBar}>
                    <LinearGradient
                      colors={['#a855f7', '#ec4899']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[
                        styles.progressFill,
                        { width: `${Math.min(parseFloat(completionRate), 100)}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.completionInfo}>
                    {thisMonthCompletions} completions out of {totalHabits * 30} possible
                  </Text>
                </LinearGradient>
              </View>

              {/* Top Habits */}
              {topHabits.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Top Habits</Text>
                  {topHabits.map((habit, index) => {
                    const stats = habit.completedDates?.length || 0;
                    return (
                      <View key={habit.id} style={styles.topHabitItem}>
                        <View style={styles.topHabitRank}>
                          <Text style={styles.rankNumber}>{index + 1}</Text>
                        </View>
                        <View style={styles.topHabitInfo}>
                          <Text style={styles.topHabitName}>{habit.name}</Text>
                          <Text style={styles.topHabitStats}>
                            {stats} completions • {habit.currentStreak || 0} day streak
                          </Text>
                        </View>
                        <Text style={styles.topHabitCount}>{stats}</Text>
                      </View>
                    );
                  })}
                </View>
              )}

              {/* Weekly Overview */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>This Week</Text>
                <View style={styles.weeklyGrid}>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                    const checkDate = new Date();
                    checkDate.setDate(checkDate.getDate() - ((checkDate.getDay() || 7) - 1) + index);
                    const dateString = checkDate.toISOString().split('T')[0];

                    const completedToday = habits.filter(
                      (h) => h.completedDates?.includes(dateString)
                    ).length;

                    return (
                      <View key={day} style={styles.weeklyDay}>
                        <Text style={styles.weeklyLabel}>{day}</Text>
                        <View
                          style={[
                            styles.weeklyCircle,
                            {
                              backgroundColor:
                                completedToday > 0 ? '#10b981' : '#1e293b',
                            },
                          ]}
                        >
                          <Text style={styles.weeklyCount}>{completedToday}</Text>
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>
            </>
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function StatCard({ icon, title, value, subtitle, gradient }) {
  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.statCard}
    >
      <Text style={styles.statCardIcon}>{icon}</Text>
      <Text style={styles.statCardValue}>{value}</Text>
      <Text style={styles.statCardTitle}>{title}</Text>
      <Text style={styles.statCardSubtitle}>{subtitle}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  gradient: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#cbd5e1',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 14,
    color: '#a0aec0',
    textAlign: 'center',
    lineHeight: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    padding: 18,
    borderRadius: 14,
    marginHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  statCardIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statCardValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  statCardTitle: {
    fontSize: 12,
    color: '#fff',
    marginTop: 4,
    fontWeight: '600',
  },
  statCardSubtitle: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  completionCard: {
    padding: 20,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#334155',
  },
  completionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  completionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#cbd5e1',
  },
  completionPercent: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  completionInfo: {
    fontSize: 12,
    color: '#a0aec0',
  },
  topHabitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderRadius: 10,
    marginBottom: 8,
  },
  topHabitRank: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e94560',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  topHabitInfo: {
    flex: 1,
  },
  topHabitName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  topHabitStats: {
    fontSize: 12,
    color: '#a0aec0',
    marginTop: 4,
  },
  topHabitCount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fbbf24',
  },
  weeklyGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  weeklyDay: {
    flex: 1,
    alignItems: 'center',
  },
  weeklyLabel: {
    fontSize: 12,
    color: '#a0aec0',
    fontWeight: '600',
    marginBottom: 8,
  },
  weeklyCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  weeklyCount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
});
