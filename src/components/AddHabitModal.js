import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const colors = ['purple', 'blue', 'green', 'orange', 'pink', 'indigo'];
const colorMap = {
  purple: '#a855f7',
  blue: '#0ea5e9',
  green: '#10b981',
  orange: '#f97316',
  pink: '#e91e63',
  indigo: '#6366f1',
};

const frequencies = ['Daily', 'Weekly', 'Monthly'];

export default function AddHabitModal({ visible, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState('purple');
  const [selectedFrequency, setSelectedFrequency] = useState('Daily');
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!name.trim()) {
      setError('Please enter a habit name');
      return;
    }

    onAdd({
      name: name.trim(),
      description: description.trim(),
      color: selectedColor,
      frequency: selectedFrequency,
    });

    setName('');
    setDescription('');
    setSelectedColor('purple');
    setSelectedFrequency('Daily');
    setError('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={['#0f1419', '#16213e']}
          style={styles.gradient}
        >
          <View style={styles.header}>
            <Text style={styles.title}>New Habit</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {/* Habit Name Input */}
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>Habit Name *</Text>
              <TextInput
                style={[styles.input, error && styles.inputError]}
                placeholder="e.g., Morning Exercise"
                placeholderTextColor="#64748b"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (text.trim()) setError('');
                }}
                maxLength={50}
              />
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
            </View>

            {/* Description Input */}
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>Description (Optional)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Add notes about this habit..."
                placeholderTextColor="#64748b"
                value={description}
                onChangeText={setDescription}
                multiline={true}
                numberOfLines={3}
                maxLength={200}
              />
              <Text style={styles.charCount}>{description.length}/200</Text>
            </View>

            {/* Color Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>Color</Text>
              <View style={styles.colorGrid}>
                {colors.map((color) => (
                  <TouchableOpacity
                    key={color}
                    onPress={() => setSelectedColor(color)}
                    style={styles.colorOption}
                  >
                    <View
                      style={[
                        styles.colorCircle,
                        {
                          backgroundColor: colorMap[color],
                          borderWidth: selectedColor === color ? 3 : 0,
                          borderColor: selectedColor === color ? '#fff' : 'transparent',
                        },
                      ]}
                    />
                    <Text style={styles.colorLabel}>
                      {color.charAt(0).toUpperCase() + color.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Frequency Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>Frequency</Text>
              <View style={styles.frequencyContainer}>
                {frequencies.map((freq) => (
                  <TouchableOpacity
                    key={freq}
                    onPress={() => setSelectedFrequency(freq)}
                    style={[
                      styles.frequencyButton,
                      selectedFrequency === freq && styles.frequencyButtonActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.frequencyButtonText,
                        selectedFrequency === freq && styles.frequencyButtonTextActive,
                      ]}
                    >
                      {freq}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Add Button */}
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAdd}
            >
              <LinearGradient
                colors={['#e94560', '#c73245']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.addButtonGradient}
              >
                <Text style={styles.addButtonText}>Create Habit</Text>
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
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  closeButton: {
    fontSize: 24,
    color: '#a0aec0',
    fontWeight: '700',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#cbd5e1',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
  },
  inputError: {
    borderColor: '#ef4444',
  },
  textArea: {
    height: 100,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 8,
    textAlign: 'right',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 6,
  },
  colorGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  colorOption: {
    alignItems: 'center',
    marginBottom: 16,
    width: '32%',
  },
  colorCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 8,
  },
  colorLabel: {
    fontSize: 12,
    color: '#cbd5e1',
    fontWeight: '500',
  },
  frequencyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  frequencyButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#1e293b',
    borderWidth: 2,
    borderColor: '#334155',
    marginHorizontal: 6,
    alignItems: 'center',
  },
  frequencyButtonActive: {
    backgroundColor: '#e94560',
    borderColor: '#e94560',
  },
  frequencyButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#a0aec0',
  },
  frequencyButtonTextActive: {
    color: '#fff',
  },
  addButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 32,
    marginBottom: 20,
    shadowColor: '#e94560',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  addButtonGradient: {
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
