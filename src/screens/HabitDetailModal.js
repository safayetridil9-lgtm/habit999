import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  SafeAreaView,
  ScrollView,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HabitContext } from '../context/HabitContext';

const colorMap = {
  purple: '#a855f7',
  blue: '#0ea5e9',
  green: '#10b981',
  orange: '#f97316',
  pink: '#e91e63',
  indigo: '#6366f1',
};

export default function HabitDetailModal({ visible, habit, onClose, onUpdate, onDelete }) {
  const { getHabitStats } = useContext(HabitContext);
  const [editMode, setEditMode] = useState(false);
  const [editedName, setEditedName] = useState(habit?.name || '');
  const [editedDescription, setEditedDescription] = useState(habit?.description || '');

  const stats = getHabitStats(habit?.id);
  const color = colorMap[habit?.color] || colorMap.purple;

  const handleSave = () => {
    if (editedName.trim()) {
      onUpdate(habit.id, {
        name: editedName.trim(),
        description: editedDescription.trim(),
      });
      setEditMode(false);
    }
  };

  const handleDelete = () => {
    onDelete(habit.id);
    onClose();
  };

  if (!habit) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={['#0f1419', '#16213e']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setEditMode(!editMode)}>
              <Text style={styles.headerAction}>{editMode ? 'Cancel' : 'Edit'}</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Color Indicator */}
            <View style={styles.colorBar}>
              <LinearGradient
                colors={[color, color + 'aa']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.colorBarGradient}
              />
            </View>

            {/* Habit Name Section */}
            <View style={styles.nameSection}>
              {editMode ? (
                <TextInput
                  style={styles.nameInput}
                  value={editedName}
                  onChangeText={setEditedName}
                  maxLength={50}
                />
              ) : (
                <Text style={styles.habitName}>{habit.name}</Text>
              )}
              {editMode && (
                <Text style={styles.charCount}>{editedName.length}/50</Text>
              )}
            </View>

            {/* Description Section */}
            <View style={styles.section}>
              {editMode ? (
                <>
                  <TextInput
                    style={[styles.input, styles.descriptionInput]}
                    placeholder="Add description..."
                    placeholderTextColor="#64748b"
                    value={editedDescription}
                    onChangeText={setEditedDescription}
                    multiline={true}
                    numberOfLines={3}
                    maxLength={200}
                  />
                  <Text style={styles.charCount}>{editedDescription.length}/200</Text>
                </>
              ) : (
                <>
                  <Text style={styles.sectionLabel}>Description</Text>
                  <Text style={styles.description}>
                    {habit.description || 'No description added'}
                  </Text>
                </>
              )}
            </View>

            {/* Stats Section */}
            {!editMode && (
              <View style={styles.statsSection}>
                <Text style={styles.sectionLabel}>Statistics</Text>
                <View style={styles.statsGrid}>
                  <View style={styles.statCard}>
                    <Text style={styles.statIcon}>🔥</Text>
                    <Text style={styles.statValue}>{stats?.currentStreak || 0}</Text>
                    <Text style={styles.statLabel}>Current Streak</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statIcon}>⭐</Text>
                    <Text style={styles.statValue}>{stats?.longestStreak || 0}</Text>
                    <Text style={styles.statLabel}>Best Streak</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statIcon}>✅</Text>
                    <Text style={styles.statValue}>{stats?.totalCompleted || 0}</Text>
                    <Text style={styles.statLabel}>Total Times</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statIcon}>📅</Text>
                    <Text style={styles.statValue}>{stats?.thisMonth || 0}</Text>
                    <Text style={styles.statLabel}>This Month</Text>
                  </View>
                </View>
              </View>
            )}

            {/* Frequency and Color Info */}
            {!editMode && (
              <View style={styles.infoSection}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Frequency</Text>
                  <Text style={styles.infoValue}>{habit.frequency}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Created</Text>
                  <Text style={styles.infoValue}>
                    {new Date(habit.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              </View>
            )}

            {/* Action Buttons */}
            {editMode && (
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSave}
                >
                  <LinearGradient
                    colors={['#10b981', '#34d399']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.buttonGradient}
                  >
                    <Text style={styles.buttonIcon}>💾</Text>
                    <Text style={styles.buttonText}>Save Changes</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            )}

            {/* Delete Button */}
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}
            >
              <LinearGradient
                colors={['#ef4444', '#dc2626']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonIcon}>🗑️</Text>
                <Text style={styles.buttonText}>Delete Habit</Text>
              </LinearGradient>
            </TouchableOpacity>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    </Modal>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  headerAction: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e94560',
  },
  closeButton: {
    fontSize: 24,
    color: '#a0aec0',
    fontWeight: '700',
  },
  content: {
    flex: 1,
    paddingBottom: 20,
  },
  colorBar: {
    height: 8,
    width: '100%',
  },
  colorBarGradient: {
    flex: 1,
  },
  nameSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  habitName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  nameInput: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  charCount: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'right',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#a0aec0',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#cbd5e1',
    lineHeight: 22,
  },
  input: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#fff',
    fontSize: 15,
  },
  descriptionInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  statsSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  statLabel: {
    fontSize: 11,
    color: '#a0aec0',
    marginTop: 4,
    textAlign: 'center',
  },
  infoSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#a0aec0',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  actionButtons: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  saveButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  deleteButton: {
    marginHorizontal: 20,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 12,
    marginBottom: 20,
  },
  buttonGradient: {
    flexDirection: 'row',
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    fontSize: 18,
    marginRight: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 2,
  },
});
