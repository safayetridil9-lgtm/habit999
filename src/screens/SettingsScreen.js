import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HabitContext } from '../context/HabitContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen({ navigation }) {
  const { habits } = useContext(HabitContext);

  const handleClearAllHabits = () => {
    Alert.alert(
      'Clear All Habits',
      'Are you sure you want to delete all your habits? This action cannot be undone.',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Clear All',
          onPress: async () => {
            await AsyncStorage.removeItem('habits');
            Alert.alert('Success', 'All habits have been cleared');
            navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'This will clear all completion dates but keep your habits. Continue?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Reset',
          onPress: async () => {
            const updatedHabits = habits.map((habit) => ({
              ...habit,
              completedDates: [],
              currentStreak: 0,
              longestStreak: 0,
            }));
            await AsyncStorage.setItem('habits', JSON.stringify(updatedHabits));
            Alert.alert('Success', 'All progress has been reset');
          },
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0f1419', '#16213e', '#0f1419']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* App Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <View style={styles.infoCard}>
              <Text style={styles.appName}>Habit Tracker</Text>
              <Text style={styles.appVersion}>v1.0.0</Text>
              <Text style={styles.appDescription}>
                Build better habits, one day at a time. Track your progress and achieve your goals.
              </Text>
            </View>
          </View>

          {/* Statistics Summary */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your Stats</Text>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Total Habits</Text>
                <Text style={styles.statValue}>{habits.length}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Total Tracked</Text>
                <Text style={styles.statValue}>
                  {habits.reduce((sum, h) => sum + (h.completedDates?.length || 0), 0)}
                </Text>
              </View>
            </View>
          </View>

          {/* Features */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Features</Text>
            <FeatureItem
              icon="✅"
              title="Track Daily Habits"
              description="Mark habits as complete each day"
            />
            <FeatureItem
              icon="🔥"
              title="Streaks"
              description="Build and maintain daily streaks"
            />
            <FeatureItem
              icon="📊"
              title="Statistics"
              description="View detailed progress analytics"
            />
            <FeatureItem
              icon="🎨"
              title="Customization"
              description="Personalize with colors and notes"
            />
          </View>

          {/* Data Management */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Data</Text>
            <TouchableOpacity style={styles.actionButton} onPress={handleResetProgress}>
              <View style={styles.actionButtonContent}>
                <Text style={styles.actionButtonIcon}>↻</Text>
                <View style={styles.actionButtonText}>
                  <Text style={styles.actionButtonTitle}>Reset Progress</Text>
                  <Text style={styles.actionButtonDescription}>
                    Keep habits but clear completion dates
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={handleClearAllHabits}>
              <View style={styles.actionButtonContent}>
                <Text style={styles.actionButtonIcon}>🗑️</Text>
                <View style={styles.actionButtonText}>
                  <Text style={styles.actionButtonTitle}>Clear All Habits</Text>
                  <Text style={styles.actionButtonDescription}>
                    Delete all habits and data permanently
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Support */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Support</Text>
            <TouchableOpacity style={styles.linkButton}>
              <Text style={styles.linkButtonIcon}>❤️</Text>
              <Text style={styles.linkButtonText}>Rate Us</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.linkButton}>
              <Text style={styles.linkButtonIcon}>⚙️</Text>
              <Text style={styles.linkButtonText}>GitHub</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Made with ❤️ for habit builders</Text>
            <Text style={styles.footerCopyright}>© 2024 All rights reserved</Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

function FeatureItem({ icon, title, description }) {
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureIcon}>{icon}</Text>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#cbd5e1',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoCard: {
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 12,
    color: '#a0aec0',
    marginBottom: 12,
  },
  appDescription: {
    fontSize: 13,
    color: '#cbd5e1',
    textAlign: 'center',
    lineHeight: 18,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 14,
    overflow: 'hidden',
  },
  statItem: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#a0aec0',
    marginBottom: 6,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  divider: {
    width: 1,
    backgroundColor: '#334155',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(30, 41, 59, 0.3)',
    borderRadius: 10,
    marginBottom: 8,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 2,
  },
  featureDescription: {
    fontSize: 12,
    color: '#a0aec0',
  },
  actionButton: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    marginBottom: 10,
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButtonText: {
    flex: 1,
    marginLeft: 12,
  },
  actionButtonTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  actionButtonDescription: {
    fontSize: 12,
    color: '#a0aec0',
    marginTop: 2,
  },
  actionButtonIcon: {
    fontSize: 20,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    marginBottom: 10,
  },
  linkButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#cbd5e1',
    marginLeft: 12,
  },
  linkButtonIcon: {
    fontSize: 18,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#cbd5e1',
    fontWeight: '500',
  },
  footerCopyright: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 6,
  },
});
