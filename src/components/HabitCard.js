import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HabitContext } from '../context/HabitContext';

import HabitDetailModal from './HabitDetailModal';

const { width } = Dimensions.get('window');

export default function HabitCard({ habit }) {
  const { logHabitCompletion, isCompletedToday, deleteHabit, getHabitStats, updateHabit } = useContext(HabitContext);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const completed = isCompletedToday(habit.id);
  const stats = getHabitStats(habit.id);

  const handleDelete = () => {
    Alert.alert('Delete Habit', `Are you sure you want to delete "${habit.name}"?`, [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Delete',
        onPress: () => deleteHabit(habit.id),
        style: 'destructive',
      },
    ]);
  };

  const colors = {
    blue: ['#0ea5e9', '#00b4db'],
    purple: ['#a855f7', '#ec4899'],
    green: ['#10b981', '#34d399'],
    orange: ['#f97316', '#fb923c'],
    pink: ['#e91e63', '#f06292'],
    indigo: ['#6366f1', '#818cf8'],
  };

  const selectedColors = colors[habit.color] || colors.purple;

  const completionPercentage = habit.completedDates ? (habit.completedDates.length / 30) * 100 : 0;

  return (
    <>
      <TouchableOpacity
        onPress={() => setDetailModalVisible(true)}
        activeOpacity={0.8}
        style={styles.card}
      >
        <LinearGradient
          colors={completed ? selectedColors : ['#1e293b', '#0f172a']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          <View style={styles.cardContent}>
            <View style={styles.leftSection}>
              <TouchableOpacity
                onPress={() => logHabitCompletion(habit.id)}
                style={styles.checkButton}
              >
                {completed ? (
                  <Text style={styles.checkEmoji}>✅</Text>
                ) : (
                  <Text style={styles.checkEmoji}>⭕</Text>
                )}
              </TouchableOpacity>

              <View style={styles.habitInfo}>
                <Text style={styles.habitName}>{habit.name}</Text>
                {habit.description && (
                  <Text style={styles.habitDescription}>{habit.description}</Text>
                )}
                <View style={styles.statsRow}>
                  <Text style={styles.statBadge}>🔥 {stats?.currentStreak || 0}</Text>
                  <Text style={styles.statBadge}>📊 {stats?.totalCompleted || 0}</Text>
                </View>
              </View>
            </View>

            <View style={styles.rightSection}>
              <View style={styles.streakContainer}>
                <Text style={styles.streakValue}>{stats?.longestStreak || 0}</Text>
                <Text style={styles.streakLabel}>Best</Text>
              </View>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBarBackground}>
              <LinearGradient
                colors={selectedColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                  styles.progressBarFill,
                  { width: `${Math.min(completionPercentage, 100)}%` },
                ]}
              />
            </View>
          </View>
        </LinearGradient>

        {/* Action buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            onPress={() => setDetailModalVisible(true)}
            style={styles.actionButton}
          >
            <Text style={styles.actionButtonIcon}>✏️</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.actionButton}>
            <Text style={styles.actionButtonIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      <HabitDetailModal
        visible={detailModalVisible}
        habit={habit}
        onClose={() => setDetailModalVisible(false)}
        onUpdate={updateHabit}
        onDelete={deleteHabit}
      />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  gradient: {
    padding: 16,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkButton: {
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkEmoji: {
    fontSize: 32,
  },
  habitInfo: {
    flex: 1,
  },
  habitName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  habitDescription: {
    fontSize: 12,
    color: '#cbd5e1',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  statBadge: {
    fontSize: 12,
    fontWeight: '500',
    color: '#cbd5e1',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 8,
  },
  rightSection: {
    marginLeft: 16,
  },
  streakContainer: {
    alignItems: 'center',
  },
  streakValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fbbf24',
  },
  streakLabel: {
    fontSize: 10,
    color: '#a0aec0',
    textTransform: 'uppercase',
    fontWeight: '600',
    marginTop: 2,
  },
  progressBarContainer: {
    marginTop: 12,
  },
  progressBarBackground: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 8,
  },
  actionButtonIcon: {
    fontSize: 18,
  },
});
